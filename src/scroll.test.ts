import { describe, test, expect } from 'bun:test'
import { scrollGeometry } from './scroll.js'
import type { HeightFn } from './presage.js'

function fixed(h: number): HeightFn {
  return () => h
}

describe('scrollGeometry', () => {
  test('computes totalHeight as sum of all item heights', () => {
    const geo = scrollGeometry([fixed(100), fixed(200), fixed(150)], 500)
    expect(geo.totalHeight).toBe(450)
  })

  test('computes heights array', () => {
    const geo = scrollGeometry([fixed(100), fixed(200), fixed(150)], 500)
    expect(geo.heights[0]).toBe(100)
    expect(geo.heights[1]).toBe(200)
    expect(geo.heights[2]).toBe(150)
  })

  test('computes offsets as prefix sums', () => {
    const geo = scrollGeometry([fixed(100), fixed(200), fixed(150)], 500)
    expect(geo.offsets[0]).toBe(0)
    expect(geo.offsets[1]).toBe(100)
    expect(geo.offsets[2]).toBe(300)
  })

  test('empty list', () => {
    const geo = scrollGeometry([], 500)
    expect(geo.totalHeight).toBe(0)
    expect(geo.heights.length).toBe(0)
    expect(geo.offsets.length).toBe(0)
  })

  test('single item', () => {
    const geo = scrollGeometry([fixed(42)], 500)
    expect(geo.totalHeight).toBe(42)
    expect(geo.heights[0]).toBe(42)
    expect(geo.offsets[0]).toBe(0)
  })

  test('passes containerWidth through to HeightFns', () => {
    const widthDependent: HeightFn = (w) => w * 0.5
    const geo = scrollGeometry([widthDependent, widthDependent], 400)
    expect(geo.heights[0]).toBe(200)
    expect(geo.heights[1]).toBe(200)
    expect(geo.totalHeight).toBe(400)
  })
})

describe('visibleRange', () => {
  test('returns items visible in viewport', () => {
    const geo = scrollGeometry([fixed(100), fixed(100), fixed(100), fixed(100), fixed(100)], 500)
    const range = geo.visibleRange(150, 200)
    expect(range.start).toBe(1)
    expect(range.end).toBe(4)
  })

  test('returns first items when scrolled to top', () => {
    const geo = scrollGeometry([fixed(100), fixed(100), fixed(100)], 500)
    const range = geo.visibleRange(0, 150)
    expect(range.start).toBe(0)
    expect(range.end).toBe(2)
  })

  test('returns last items when scrolled to bottom', () => {
    const geo = scrollGeometry([fixed(100), fixed(100), fixed(100)], 500)
    const range = geo.visibleRange(200, 150)
    expect(range.start).toBe(2)
    expect(range.end).toBe(3)
  })

  test('empty list returns zero range', () => {
    const geo = scrollGeometry([], 500)
    const range = geo.visibleRange(0, 100)
    expect(range.start).toBe(0)
    expect(range.end).toBe(0)
  })
})

describe('offsetOf', () => {
  test('returns Y position of item', () => {
    const geo = scrollGeometry([fixed(100), fixed(200), fixed(150)], 500)
    expect(geo.offsetOf(0)).toBe(0)
    expect(geo.offsetOf(1)).toBe(100)
    expect(geo.offsetOf(2)).toBe(300)
  })
})

describe('indexAt', () => {
  test('returns index of item at scroll position', () => {
    const geo = scrollGeometry([fixed(100), fixed(200), fixed(150)], 500)
    expect(geo.indexAt(0)).toBe(0)
    expect(geo.indexAt(50)).toBe(0)
    expect(geo.indexAt(100)).toBe(1)
    expect(geo.indexAt(250)).toBe(1)
    expect(geo.indexAt(300)).toBe(2)
  })

  test('returns last index when past end', () => {
    const geo = scrollGeometry([fixed(100), fixed(100)], 500)
    expect(geo.indexAt(200)).toBeLessThanOrEqual(1)
  })
})

describe('resize', () => {
  test('recomputes heights at new width', () => {
    const widthDependent: HeightFn = (w) => w * 0.5
    const geo = scrollGeometry([widthDependent, widthDependent], 400)
    expect(geo.totalHeight).toBe(400)

    const resized = geo.resize(200)
    expect(resized.totalHeight).toBe(200)
    expect(resized.heights[0]).toBe(100)
    expect(resized.heights[1]).toBe(100)
  })
})

describe('insert', () => {
  test('inserts item and recomputes', () => {
    const geo = scrollGeometry([fixed(100), fixed(100)], 500)
    const updated = geo.insert(1, fixed(50))
    expect(updated.totalHeight).toBe(250)
    expect(updated.heights.length).toBe(3)
    expect(updated.heights[0]).toBe(100)
    expect(updated.heights[1]).toBe(50)
    expect(updated.heights[2]).toBe(100)
    expect(updated.offsets[2]).toBe(150)
  })
})

describe('remove', () => {
  test('removes item and recomputes', () => {
    const geo = scrollGeometry([fixed(100), fixed(50), fixed(100)], 500)
    const updated = geo.remove(1)
    expect(updated.totalHeight).toBe(200)
    expect(updated.heights.length).toBe(2)
    expect(updated.offsets[1]).toBe(100)
  })
})

describe('replace', () => {
  test('replaces item and recomputes', () => {
    const geo = scrollGeometry([fixed(100), fixed(50), fixed(100)], 500)
    const updated = geo.replace(1, fixed(200))
    expect(updated.totalHeight).toBe(400)
    expect(updated.heights[1]).toBe(200)
    expect(updated.offsets[2]).toBe(300)
  })
})
