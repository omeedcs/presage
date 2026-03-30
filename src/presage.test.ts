import { beforeAll, describe, test, expect } from 'bun:test'
import { fixed, spacer, image, text, stack, pad, constrain, conditional, scrollGeometry } from './presage.js'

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

describe('stack', () => {
  test('sums child heights', () => {
    const h = stack([fixed(40), fixed(60), fixed(20)])
    expect(h(500)).toBe(120)
  })

  test('sums child heights with gap', () => {
    const h = stack([fixed(40), fixed(60), fixed(20)], 10)
    // 40 + 10 + 60 + 10 + 20 = 140
    expect(h(500)).toBe(140)
  })

  test('single child has no gap', () => {
    const h = stack([fixed(40)], 10)
    expect(h(500)).toBe(40)
  })

  test('empty children returns zero', () => {
    const h = stack([])
    expect(h(500)).toBe(0)
  })

  test('passes container width through to children', () => {
    const h = stack([image(800, 600), image(400, 200)])
    // At 400px: image1 = 400*(600/800) = 300, image2 = 400*(200/400) = 200
    expect(h(400)).toBe(500)
  })
})

describe('pad', () => {
  test('uniform padding adds to height and subtracts from width', () => {
    // image(800, 600) at effective width (500 - 20 - 20 = 460): 460*(600/800) = 345
    // Total: 345 + 20 + 20 = 385
    const h = pad(image(800, 600), 20)
    expect(h(500)).toBe(385)
  })

  test('asymmetric padding', () => {
    // Effective width: 500 - 10 - 30 = 460
    // image height at 460: 460*(600/800) = 345
    // Total: 345 + 5 + 15 = 365
    const h = pad(image(800, 600), { top: 5, right: 30, bottom: 15, left: 10 })
    expect(h(500)).toBe(365)
  })

  test('padding with fixed child', () => {
    const h = pad(fixed(100), 16)
    // 100 + 16 + 16 = 132
    expect(h(500)).toBe(132)
  })
})

describe('constrain', () => {
  test('maxWidth clamps the width input', () => {
    const h = constrain(image(800, 600), { maxWidth: 400 })
    expect(h(1000)).toBe(300)
  })

  test('minWidth clamps the width input', () => {
    const h = constrain(image(800, 600), { minWidth: 300 })
    expect(h(100)).toBe(225)
  })

  test('maxHeight clamps the output', () => {
    const h = constrain(fixed(200), { maxHeight: 150 })
    expect(h(500)).toBe(150)
  })

  test('minHeight clamps the output', () => {
    const h = constrain(fixed(10), { minHeight: 50 })
    expect(h(500)).toBe(50)
  })

  test('no constraints passes through', () => {
    const h = constrain(fixed(100), {})
    expect(h(500)).toBe(100)
  })
})

describe('conditional', () => {
  test('uses then branch when test is true', () => {
    const h = conditional(
      (w) => w >= 600,
      fixed(100),
      fixed(200),
    )
    expect(h(800)).toBe(100)
  })

  test('uses else branch when test is false', () => {
    const h = conditional(
      (w) => w >= 600,
      fixed(100),
      fixed(200),
    )
    expect(h(400)).toBe(200)
  })

  test('passes width through to the chosen branch', () => {
    const h = conditional(
      (w) => w >= 600,
      image(800, 600),
      fixed(0),
    )
    expect(h(800)).toBe(600)
    expect(h(400)).toBe(0)
  })
})

describe('integration: full API composition', () => {
  test('chat message card composed and scrolled', () => {
    const messageCard = pad(stack([
      fixed(20),
      fixed(60),
      image(800, 600),
    ], 4), 12)

    // At 400px wide: padding shrinks to 376px inner width
    // fixed: 20
    // fixed: 60
    // image at 376px: 376 * (600/800) = 282
    // gaps: 4 + 4 = 8
    // padding: 12 + 12 = 24
    // total: 20 + 60 + 282 + 8 + 24 = 394
    expect(messageCard(400)).toBe(394)

    const items = Array.from({ length: 5 }, () => messageCard)
    const geo = scrollGeometry(items, 400)

    expect(geo.totalHeight).toBe(394 * 5)
    expect(geo.offsetOf(2)).toBe(394 * 2)

    const { start, end } = geo.visibleRange(0, 500)
    expect(start).toBe(0)
    expect(end).toBe(2)
  })
})
