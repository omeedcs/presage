import { describe, test, expect } from 'bun:test'
import { fixed, spacer, image } from './presage.js'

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
