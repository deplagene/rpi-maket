import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { chromium } from 'playwright-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const port = Number(process.env.PREVIEW_PORT ?? 4987)
const base = `http://127.0.0.1:${port}`
const chromePath = process.env.CHROME_PATH ?? '/usr/bin/chromium'
const scale = 1440 / 797

// The reference is 797 x 446. Values are read from the mock and multiplied by
// the factor that maps it onto the 1440 px implementation.
const referenceMetrics = [
  { key: 'header.height', reference: 43, target: 43 * scale, measured: (l) => l.header.height },
  { key: 'heroCard.width', reference: 314, target: 314 * scale, measured: (l) => l.heroCard.width },
  { key: 'heroCard.height', reference: 262, target: 262 * scale, measured: (l) => l.heroCard.height },
  { key: 'panel.width', reference: 252, target: 252 * scale, measured: (l) => l.panel.width },
  { key: 'panel.height', reference: 168, target: 168 * scale, measured: (l) => l.panel.height },
  { key: 'accent.diameter', reference: 111, target: 111 * scale, measured: (l) => l.accent.width },
  { key: 'white.diameter', reference: 50, target: 50 * scale, measured: (l) => l.white.width },
  { key: 'principles.height', reference: 43, target: 43 * scale, measured: (l) => l.principles.height },
  { key: 'page.height', reference: 446, target: 446 * scale, measured: (l) => l.viewport.scrollHeight },
]

async function waitForServer(url, attempts = 80) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url)
      if (response.ok) return
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  throw new Error(`Preview server did not start at ${url}`)
}

async function readLayout(page) {
  return page.evaluate(() => {
    const box = (selector) => {
      const element = document.querySelector(selector)
      if (!element) return null
      const rect = element.getBoundingClientRect()
      return {
        x: Number(rect.x.toFixed(1)),
        y: Number(rect.y.toFixed(1)),
        width: Number(rect.width.toFixed(1)),
        height: Number(rect.height.toFixed(1)),
      }
    }

    return {
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
      },
      header: box('[data-metrics="header"]'),
      hero: box('[data-metrics="hero"]'),
      heroCard: box('[data-metrics="hero-card"]'),
      panel: box('[data-metrics="hero-panel"]'),
      accent: box('[data-metrics="circle-accent"]'),
      white: box('[data-metrics="circle-white"]'),
      principles: box('[data-metrics="principles"]'),
      footer: box('[data-metrics="footer"]'),
    }
  })
}

async function getVitals(page) {
  await page.waitForTimeout(1000)
  return page.evaluate(
    () =>
      new Promise((resolve) => {
        const navigation = performance.getEntriesByType('navigation')[0]
        const paints = performance.getEntriesByType('paint')
        let lcp = 0
        let cls = 0

        try {
          new PerformanceObserver((list) => {
            const entries = list.getEntries()
            if (entries.length > 0) lcp = entries[entries.length - 1].startTime
          }).observe({ type: 'largest-contentful-paint', buffered: true })

          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) cls += entry.value
            }
          }).observe({ type: 'layout-shift', buffered: true })
        } catch {
          // PerformanceObserver type is not supported.
        }

        setTimeout(
          () =>
            resolve({
              fcp:
                paints.find((entry) => entry.name === 'first-contentful-paint')
                  ?.startTime ?? null,
              lcp: Number(lcp.toFixed(1)),
              cls: Number(cls.toFixed(4)),
              ttfb: navigation ? Number(navigation.responseStart.toFixed(1)) : null,
              domContentLoaded: navigation
                ? Number(navigation.domContentLoadedEventEnd.toFixed(1))
                : null,
              load: navigation ? Number(navigation.loadEventEnd.toFixed(1)) : null,
            }),
          300,
        )
      }),
  )
}

async function readBundle() {
  const assetsDir = path.join(root, 'dist', 'assets')
  const fontsDir = path.join(root, 'dist', 'fonts')
  const files = []

  if (existsSync(assetsDir)) {
    for (const name of await readdir(assetsDir)) {
      const buffer = await readFile(path.join(assetsDir, name))
      files.push({ name, bytes: buffer.length, gzip: gzipSync(buffer).length })
    }
  }

  let fontBytes = 0
  if (existsSync(fontsDir)) {
    for (const name of await readdir(fontsDir)) {
      if (name.endsWith('.woff2')) {
        fontBytes += (await readFile(path.join(fontsDir, name))).length
      }
    }
  }

  const sum = (items) => items.reduce((total, item) => total + item.bytes, 0)
  const sumGzip = (items) => items.reduce((total, item) => total + item.gzip, 0)
  const js = files.filter((file) => file.name.endsWith('.js'))
  const css = files.filter((file) => file.name.endsWith('.css'))

  return {
    js: { raw: sum(js), gzip: sumGzip(js), files: js },
    css: { raw: sum(css), gzip: sumGzip(css), files: css },
    fonts: { raw: fontBytes },
    total: { raw: sum(files) + fontBytes, gzip: sumGzip(files) },
  }
}

async function readCoverage() {
  const summaryPath = path.join(root, 'coverage', 'coverage-summary.json')
  if (!existsSync(summaryPath)) return null
  const summary = JSON.parse(await readFile(summaryPath, 'utf8'))
  const total = summary.total
  return {
    lines: total.lines.pct,
    statements: total.statements.pct,
    functions: total.functions.pct,
    branches: total.branches.pct,
  }
}

function runLighthouse() {
  return new Promise((resolve) => {
    const lighthouse = path.join(root, 'node_modules', '.bin', 'lighthouse')
    if (!existsSync(lighthouse)) {
      resolve({ skipped: 'Lighthouse CLI is not installed' })
      return
    }

    const outputPath = path.join(root, 'docs', 'lighthouse-desktop.json')
    const child = spawn(
      lighthouse,
      [
        `${base}/`,
        '--preset=desktop',
        '--only-categories=performance,accessibility,best-practices,seo',
        '--output=json',
        `--output-path=${outputPath}`,
        '--quiet',
        '--chrome-flags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage',
      ],
      {
        cwd: root,
        env: { ...process.env, CHROME_PATH: chromePath },
        stdio: ['ignore', 'ignore', 'pipe'],
      },
    )

    let stderr = ''
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString()
    })
    child.on('exit', async (code) => {
      if (code !== 0) {
        resolve({
          error: `Lighthouse exited with code ${code}`,
          stderr: stderr.slice(-2000),
        })
        return
      }

      try {
        const report = JSON.parse(await readFile(outputPath, 'utf8'))
        resolve({
          performance: Math.round(report.categories.performance.score * 100),
          accessibility: Math.round(report.categories.accessibility.score * 100),
          bestPractices: Math.round(
            report.categories['best-practices'].score * 100,
          ),
          seo: Math.round(report.categories.seo.score * 100),
          metrics: {
            fcp: report.audits['first-contentful-paint'].numericValue,
            lcp: report.audits['largest-contentful-paint'].numericValue,
            tbt: report.audits['total-blocking-time'].numericValue,
            cls: report.audits['cumulative-layout-shift'].numericValue,
            speedIndex: report.audits['speed-index'].numericValue,
          },
          report: 'docs/lighthouse-desktop.json',
        })
      } catch (error) {
        resolve({ error: `Could not read Lighthouse report: ${error.message}` })
      }
    })
  })
}

const server = spawn(
  process.execPath,
  [
    path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'),
    'preview',
    '--port',
    String(port),
    '--strictPort',
    '--host',
    '127.0.0.1',
  ],
  { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] },
)

server.stderr.on('data', (chunk) => process.stderr.write(chunk))

let browser
try {
  await waitForServer(base)
  await mkdir(path.join(root, 'docs'), { recursive: true })

  browser = await chromium.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  })

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 806 },
    deviceScaleFactor: 1,
  })
  const desktopPage = await desktop.newPage()
  await desktopPage.goto(base, { waitUntil: 'networkidle' })
  await desktopPage.evaluate(() => document.fonts.ready)
  const layout = await readLayout(desktopPage)
  const desktopVitals = await getVitals(desktopPage)
  await desktopPage.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'home-1440x806.png'),
  })

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
  })
  const mobilePage = await mobile.newPage()
  await mobilePage.goto(base, { waitUntil: 'networkidle' })
  await mobilePage.evaluate(() => document.fonts.ready)
  const mobileVitals = await getVitals(mobilePage)
  await mobilePage.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'home-390x844.png'),
    fullPage: true,
  })

  const fidelity = referenceMetrics.map((metric) => {
    const measured = metric.measured(layout)
    return {
      metric: metric.key,
      reference: metric.reference,
      target: Number(metric.target.toFixed(1)),
      measured: Number(measured.toFixed(1)),
      delta: Number((measured - metric.target).toFixed(1)),
    }
  })

  const bundle = await readBundle()
  const coverage = await readCoverage()
  const lighthouse = await runLighthouse()

  const result = {
    generatedAt: new Date().toISOString(),
    environment: {
      viewportDesktop: '1440x806',
      viewportMobile: '390x844',
      browser: 'Chromium (Playwright)',
      node: process.version,
    },
    layout: { boxes: layout, fidelity },
    webVitals: { desktop: desktopVitals, mobile: mobileVitals },
    lighthouse,
    bundle,
    coverage,
  }

  await writeFile(
    path.join(root, 'docs', 'metrics.json'),
    `${JSON.stringify(result, null, 2)}\n`,
    'utf8',
  )

  console.log('\nMetrics')
  console.log('-------')
  console.log('Desktop LCP:', desktopVitals.lcp, 'ms')
  console.log('Desktop CLS:', desktopVitals.cls)
  console.log('Mobile LCP:', mobileVitals.lcp, 'ms')
  console.log('Mobile CLS:', mobileVitals.cls)
  console.log(
    'Bundle JS:',
    (bundle.js.gzip / 1024).toFixed(1),
    'kB gzip /',
    (bundle.js.raw / 1024).toFixed(1),
    'kB raw',
  )
  console.log(
    'Bundle CSS:',
    (bundle.css.gzip / 1024).toFixed(1),
    'kB gzip /',
    (bundle.css.raw / 1024).toFixed(1),
    'kB raw',
  )
  console.log('Lighthouse:', JSON.stringify(lighthouse))
  console.log(
    'Max layout delta:',
    Math.max(...fidelity.map((row) => Math.abs(row.delta))).toFixed(1),
    'px',
  )
  console.log('Coverage:', JSON.stringify(coverage))
  console.log('Report: docs/metrics.json')
} finally {
  await browser?.close()
  server.kill('SIGTERM')
}
