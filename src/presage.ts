// Height prediction engine for content-driven UIs.
//
// Core type: HeightFn = (containerWidth: number) => number
// Primitives create HeightFns. Combinators compose them.
// ScrollGeometry consumes them for virtualization.
//
// Uses @chenglou/pretext for text measurement. Everything else is
// pure arithmetic — no DOM reads, no canvas calls, no allocations
// on the hot path.

import { prepare, layout as pretextLayout } from '@chenglou/pretext'
import type { PreparedText } from '@chenglou/pretext'

// --- Core type ---

export type HeightFn = (containerWidth: number) => number

// --- Primitives ---

export function fixed(height: number): HeightFn {
  return () => height
}

export function spacer(height: number): HeightFn {
  return () => height
}

export function image(intrinsicWidth: number, intrinsicHeight: number): HeightFn {
  const ratio = intrinsicHeight / intrinsicWidth
  return (containerWidth: number) => {
    const effectiveWidth = Math.min(containerWidth, intrinsicWidth)
    return effectiveWidth * ratio
  }
}

export function text(content: string, font: string, lineHeight: number): HeightFn {
  if (content.length === 0) return () => 0
  const prepared: PreparedText = prepare(content, font)
  return (containerWidth: number) => {
    const result = pretextLayout(prepared, containerWidth, lineHeight)
    return result.height
  }
}

// --- Combinators ---

export function stack(children: HeightFn[], gap?: number): HeightFn {
  if (children.length === 0) return () => 0
  const g = gap ?? 0
  return (containerWidth: number) => {
    let total = 0
    for (let i = 0; i < children.length; i++) {
      if (i > 0 && g > 0) total += g
      total += children[i]!(containerWidth)
    }
    return total
  }
}

export function pad(
  child: HeightFn,
  padding: number | { top: number; right: number; bottom: number; left: number },
): HeightFn {
  const top = typeof padding === 'number' ? padding : padding.top
  const right = typeof padding === 'number' ? padding : padding.right
  const bottom = typeof padding === 'number' ? padding : padding.bottom
  const left = typeof padding === 'number' ? padding : padding.left
  const horizontalPadding = left + right
  const verticalPadding = top + bottom
  return (containerWidth: number) => {
    return child(containerWidth - horizontalPadding) + verticalPadding
  }
}

export function constrain(
  child: HeightFn,
  opts: { minWidth?: number; maxWidth?: number; minHeight?: number; maxHeight?: number },
): HeightFn {
  return (containerWidth: number) => {
    let w = containerWidth
    if (opts.minWidth !== undefined && w < opts.minWidth) w = opts.minWidth
    if (opts.maxWidth !== undefined && w > opts.maxWidth) w = opts.maxWidth
    let h = child(w)
    if (opts.minHeight !== undefined && h < opts.minHeight) h = opts.minHeight
    if (opts.maxHeight !== undefined && h > opts.maxHeight) h = opts.maxHeight
    return h
  }
}

export function conditional(
  test: (width: number) => boolean,
  thenFn: HeightFn,
  elseFn: HeightFn,
): HeightFn {
  return (containerWidth: number) => {
    return test(containerWidth) ? thenFn(containerWidth) : elseFn(containerWidth)
  }
}

export { scrollGeometry } from './scroll.js'
export type { ScrollGeometry } from './scroll.js'
