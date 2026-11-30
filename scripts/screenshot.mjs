import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const port = Number(process.env.PREVIEW_PORT ?? 4987)
const base = `http://127.0.0.1:${port}`
const chromePath = process.env.CHROME_PATH ?? '/usr/bin/chromium'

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

    const h1 = document.querySelector('h1')
    const styles = h1 ? getComputedStyle(h1) : null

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
      h1: {
        ...box('h1'),
        fontSize: styles?.fontSize,
        lineHeight: styles?.lineHeight,
        fontWeight: styles?.fontWeight,
        fontFamily: styles?.fontFamily,
        color: styles?.color,
      },
    }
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
  await mkdir(path.join(root, 'docs', 'screenshots'), { recursive: true })

  browser = await chromium.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  })

  const context = await browser.newContext({
    viewport: { width: 1440, height: 806 },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'home-1440x806.png'),
  })
  const layout = await readLayout(page)
  console.log(JSON.stringify({ layout }, null, 2))

  await page.goto(`${base}/trees`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'catalog-1440x806.png'),
  })
  await page.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'catalog-full.png'),
    fullPage: true,
  })

  await page.goto(`${base}/delivery`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'delivery-1440x806.png'),
  })

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
  })
  const mobilePage = await mobile.newPage()
  await mobilePage.goto(base, { waitUntil: 'networkidle' })
  await mobilePage.evaluate(() => document.fonts.ready)
  await mobilePage.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'home-390x844.png'),
    fullPage: true,
  })
  await mobilePage.getByRole('button', { name: 'Открыть меню' }).click()
  await mobilePage.waitForTimeout(300)
  await mobilePage.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'home-390-menu.png'),
  })
  await mobilePage.getByRole('button', { name: 'Закрыть меню' }).click()
  await mobilePage.goto(`${base}/trees`, { waitUntil: 'networkidle' })
  await mobilePage.evaluate(() => document.fonts.ready)
  await mobilePage.screenshot({
    path: path.join(root, 'docs', 'screenshots', 'catalog-390.png'),
    fullPage: true,
  })

  console.log('Screenshots written to docs/screenshots')
} finally {
  await browser?.close()
  server.kill('SIGTERM')
}
