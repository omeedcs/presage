import type { HeightFn } from './presage.js'

export type ScrollGeometry = {
  readonly totalHeight: number
  readonly heights: Float64Array
  readonly offsets: Float64Array
  visibleRange(scrollTop: number, viewportHeight: number): { start: number; end: number }
  offsetOf(index: number): number
  indexAt(scrollY: number): number
  resize(newWidth: number): ScrollGeometry
  insert(index: number, item: HeightFn): ScrollGeometry
  remove(index: number): ScrollGeometry
  replace(index: number, item: HeightFn): ScrollGeometry
}

export function scrollGeometry(items: HeightFn[], containerWidth: number): ScrollGeometry {
  const count = items.length
  const heights = new Float64Array(count)
  const offsets = new Float64Array(count)

  let total = 0
  for (let i = 0; i < count; i++) {
    const h = items[i]!(containerWidth)
    heights[i] = h
    offsets[i] = total
    total += h
  }

  return createScrollGeometry(items, containerWidth, heights, offsets, total)
}

function createScrollGeometry(
  items: HeightFn[],
  containerWidth: number,
  heights: Float64Array,
  offsets: Float64Array,
  totalHeight: number,
): ScrollGeometry {
  return {
    totalHeight,
    heights,
    offsets,
    visibleRange(scrollTop: number, viewportHeight: number) {
      return computeVisibleRange(offsets, heights, scrollTop, viewportHeight)
    },
    offsetOf(index: number) {
      return offsets[index] ?? 0
    },
    indexAt(scrollY: number) {
      return binarySearchOffset(offsets, heights, scrollY)
    },
    resize(newWidth: number) {
      return scrollGeometry(items, newWidth)
    },
    insert(index: number, item: HeightFn) {
      const newItems = [...items.slice(0, index), item, ...items.slice(index)]
      return scrollGeometry(newItems, containerWidth)
    },
    remove(index: number) {
      const newItems = [...items.slice(0, index), ...items.slice(index + 1)]
      return scrollGeometry(newItems, containerWidth)
    },
    replace(index: number, item: HeightFn) {
      const newItems = [...items]
      newItems[index] = item
      return scrollGeometry(newItems, containerWidth)
    },
  }
}

function binarySearchOffset(offsets: Float64Array, heights: Float64Array, scrollY: number): number {
  const count = offsets.length
  if (count === 0) return 0

  let lo = 0
  let hi = count - 1

  while (lo < hi) {
    const mid = (lo + hi) >>> 1
    const itemBottom = offsets[mid]! + heights[mid]!
    if (itemBottom <= scrollY) {
      lo = mid + 1
    } else {
      hi = mid
    }
  }

  return lo
}

function computeVisibleRange(
  offsets: Float64Array,
  heights: Float64Array,
  scrollTop: number,
  viewportHeight: number,
): { start: number; end: number } {
  const count = offsets.length
  if (count === 0) return { start: 0, end: 0 }

  const start = binarySearchOffset(offsets, heights, scrollTop)

  const viewBottom = scrollTop + viewportHeight
  let end = start
  while (end < count && offsets[end]! < viewBottom) {
    end++
  }

  return { start, end }
}
