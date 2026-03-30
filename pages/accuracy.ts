import { image, text, stack, pad } from '../src/presage.js'
import type { HeightFn } from '../src/presage.js'
import { CONTAINER_WIDTHS, FONT, LINE_HEIGHT, TEXTS, IMAGES } from '../src/test-data.js'

type AccuracyRow = {
  label: string
  width: number
  predicted: number
  actual: number
  diff: number
}

type AccuracyReport = {
  status: 'ready' | 'error'
  total: number
  matchCount: number
  mismatchCount: number
  rows: AccuracyRow[]
  mismatches: AccuracyRow[]
}

declare global {
  interface Window {
    __ACCURACY_REPORT__?: AccuracyReport
  }
}

const TOLERANCE = 0.5

const reportEl = document.getElementById('accuracy-report')!

type CorpusEntry = {
  label: string
  heightFn: HeightFn
  buildDOM: (container: HTMLDivElement) => void
}

// Build test corpus
const corpus: CorpusEntry[] = []

// Text-only blocks
for (const t of TEXTS) {
  corpus.push({
    label: `text: "${t.slice(0, 30)}..."`,
    heightFn: text(t, FONT, LINE_HEIGHT),
    buildDOM(container) {
      const el = document.createElement('div')
      el.style.font = FONT
      el.style.lineHeight = `${LINE_HEIGHT}px`
      el.style.wordBreak = 'normal'
      el.style.overflowWrap = 'break-word'
      el.textContent = t
      container.appendChild(el)
    },
  })
}

// Text with padding
for (const t of TEXTS.slice(0, 2)) {
  corpus.push({
    label: `padded text: "${t.slice(0, 20)}..."`,
    heightFn: pad(text(t, FONT, LINE_HEIGHT), 12),
    buildDOM(container) {
      const el = document.createElement('div')
      el.style.font = FONT
      el.style.lineHeight = `${LINE_HEIGHT}px`
      el.style.wordBreak = 'normal'
      el.style.overflowWrap = 'break-word'
      el.style.padding = '12px'
      el.style.boxSizing = 'border-box'
      el.textContent = t
      container.appendChild(el)
    },
  })
}

// Image blocks
for (const img of IMAGES) {
  corpus.push({
    label: `image: ${img.label} (${img.w}x${img.h})`,
    heightFn: image(img.w, img.h),
    buildDOM(container) {
      const el = document.createElement('div')
      el.style.width = '100%'
      el.style.maxWidth = `${img.w}px`
      el.style.aspectRatio = `${img.w} / ${img.h}`
      el.style.background = '#ccc'
      container.appendChild(el)
    },
  })
}

// Stacked blocks (text + image with gap)
for (const img of IMAGES.slice(0, 1)) {
  for (const t of TEXTS.slice(0, 2)) {
    corpus.push({
      label: `stack: text + ${img.label} image`,
      heightFn: stack([text(t, FONT, LINE_HEIGHT), image(img.w, img.h)], 8),
      buildDOM(container) {
        const wrapper = document.createElement('div')
        wrapper.style.display = 'flex'
        wrapper.style.flexDirection = 'column'
        wrapper.style.gap = '8px'

        const textEl = document.createElement('div')
        textEl.style.font = FONT
        textEl.style.lineHeight = `${LINE_HEIGHT}px`
        textEl.style.wordBreak = 'normal'
        textEl.style.overflowWrap = 'break-word'
        textEl.textContent = t

        const imgEl = document.createElement('div')
        imgEl.style.width = '100%'
        imgEl.style.maxWidth = `${img.w}px`
        imgEl.style.aspectRatio = `${img.w} / ${img.h}`
        imgEl.style.background = '#ccc'

        wrapper.appendChild(textEl)
        wrapper.appendChild(imgEl)
        container.appendChild(wrapper)
      },
    })
  }
}

// Run the sweep
async function runSweep(): Promise<void> {
  const rows: AccuracyRow[] = []
  const mismatches: AccuracyRow[] = []

  const measureContainer = document.createElement('div')
  measureContainer.style.position = 'absolute'
  measureContainer.style.left = '-9999px'
  measureContainer.style.top = '0'
  document.body.appendChild(measureContainer)

  for (const block of corpus) {
    for (const width of CONTAINER_WIDTHS) {
      const container = document.createElement('div')
      container.style.width = `${width}px`
      container.style.overflow = 'hidden'
      measureContainer.appendChild(container)

      block.buildDOM(container)

      const actual = container.getBoundingClientRect().height
      const predicted = block.heightFn(width)
      const diff = Math.abs(predicted - actual)

      const row: AccuracyRow = { label: block.label, width, predicted, actual, diff }
      rows.push(row)
      if (diff > TOLERANCE) {
        mismatches.push(row)
      }

      measureContainer.removeChild(container)
    }
  }

  document.body.removeChild(measureContainer)

  const report: AccuracyReport = {
    status: 'ready',
    total: rows.length,
    matchCount: rows.length - mismatches.length,
    mismatchCount: mismatches.length,
    rows,
    mismatches,
  }

  window.__ACCURACY_REPORT__ = report

  reportEl.textContent = [
    `Total: ${report.total}`,
    `Match: ${report.matchCount}`,
    `Mismatch: ${report.mismatchCount}`,
    '',
    ...mismatches.map(m =>
      `MISS: ${m.label} @ ${m.width}px — predicted=${m.predicted.toFixed(2)}, actual=${m.actual.toFixed(2)}, diff=${m.diff.toFixed(2)}`
    ),
    mismatches.length === 0 ? 'All tests passed!' : '',
  ].join('\n')
}

runSweep()
