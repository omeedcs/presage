// Height prediction engine for content-driven UIs.
//
// Core type: HeightFn = (containerWidth: number) => number
// Primitives create HeightFns. Combinators compose them.
// ScrollGeometry consumes them for virtualization.
//
// Uses @chenglou/pretext for text measurement. Everything else is
// pure arithmetic — no DOM reads, no canvas calls, no allocations
// on the hot path.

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
