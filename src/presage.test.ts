import { beforeAll, describe, test, expect } from 'bun:test'
import { fixed, spacer, image, text } from './presage.js'

// --- Canvas mock for pretext's prepare() ---

function parseFontSize(font: string): number {
  const match = font.match(/(\d+(?:\.\d+)?)\s*px/)
  return match ? Number.parseFloat(match[1]!) : 16
}

function measureWidth(str: string, font: string): number {
  const fontSize = parseFontSize(font)
  let width = 0
  for (const ch of str) {
    if (ch === ' ') width += fontSize * 0.33
    else width += fontSize * 0.6
  }
  return width
}

class TestCanvasRenderingContext2D {
  font = ''
  measureText(str: string): { width: number } {
    return { width: measureWidth(str, this.font) }
  }
}

class TestOffscreenCanvas {
  constructor(_width: number, _height: number) {}
  getContext(_kind: string): TestCanvasRenderingContext2D {
    return new TestCanvasRenderingContext2D()
  }
}

beforeAll(() => {
  Reflect.set(globalThis, 'OffscreenCanvas', TestOffscreenCanvas)
})

describe('fixed', () => {
  test('returns constant height regardless of width', () => {
    const h = fixed(40)
    expect(h(100)).toBe(40)
    expect(h(500)).toBe(40)
    expect(h(0)).toBe(40)
  })
})

describe('spacer', () => {
  test('returns constant height regardless of width', () => {
    const h = spacer(16)
    expect(h(200)).toBe(16)
    expect(h(800)).toBe(16)
  })
})

describe('image', () => {
  test('scales proportionally when container is narrower than intrinsic', () => {
    const h = image(800, 600)
    expect(h(400)).toBe(300)
  })

  test('caps at intrinsic height when container is wider', () => {
    const h = image(800, 600)
    expect(h(1200)).toBe(600)
  })

  test('matches intrinsic height at intrinsic width', () => {
    const h = image(800, 600)
    expect(h(800)).toBe(600)
  })

  test('handles square aspect ratio', () => {
    const h = image(100, 100)
    expect(h(50)).toBe(50)
    expect(h(200)).toBe(100)
  })

  test('handles tall aspect ratio', () => {
    const h = image(400, 1200)
    expect(h(200)).toBe(600)
  })
})

describe('text', () => {
  test('returns a HeightFn that computes height from pretext', () => {
    const h = text('hello', '16px Arial', 20)
    const height = h(1000)
    // At 1000px, "hello" is 1 line: 1 * 20 = 20
    expect(height).toBe(20)
  })

  test('returns taller height at narrow width', () => {
    const longText = 'The quick brown fox jumps over the lazy dog and keeps running far away'
    const h = text(longText, '16px Arial', 20)
    const wideHeight = h(1000)
    const narrowHeight = h(100)
    expect(narrowHeight).toBeGreaterThan(wideHeight)
  })

  test('empty text returns zero height', () => {
    const h = text('', '16px Arial', 20)
    expect(h(500)).toBe(0)
  })
})
