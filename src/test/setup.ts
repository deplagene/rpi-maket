import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

Object.defineProperty(window, 'innerWidth', {
  value: 1440,
  writable: true,
  configurable: true,
})

Object.defineProperty(window, 'innerHeight', {
  value: 900,
  writable: true,
  configurable: true,
})

Object.defineProperty(window, 'scrollTo', {
  value: () => {},
  writable: true,
})

afterEach(() => {
  cleanup()
})
