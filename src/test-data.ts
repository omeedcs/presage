// Content block definitions for accuracy verification.
// Each block describes content structure + the CSS that renders it.

export const CONTAINER_WIDTHS = [200, 300, 400, 500, 600, 700, 800, 1000] as const

export const FONT = '16px "Helvetica Neue", Helvetica, Arial, sans-serif'
export const LINE_HEIGHT = 20

export const TEXTS = [
  'Hello world',
  'The quick brown fox jumps over the lazy dog and keeps running far away across the meadow',
  'AGI 春天到了. بدأت الرحلة 🚀',
  'Short',
  'A somewhat longer piece of text that should wrap at moderate widths but stay on one line when wide enough',
] as const

export const IMAGES = [
  { w: 800, h: 600, label: 'landscape' },
  { w: 400, h: 1200, label: 'tall' },
  { w: 100, h: 100, label: 'square' },
] as const
