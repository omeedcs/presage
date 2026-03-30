import { fixed, image, text, stack, pad, scrollGeometry } from '../src/presage.js'
import type { HeightFn } from '../src/presage.js'

const FONT = '16px "Helvetica Neue", Helvetica, Arial, sans-serif'
const LINE_HEIGHT = 20
const WARMUP = 3
const RUNS = 10
const ITEM_COUNT = 10_000

const reportEl = document.getElementById('benchmark-report')!

function log(msg: string): void {
  reportEl.textContent += msg + '\n'
}

function bench(label: string, fn: () => void): number {
  for (let i = 0; i < WARMUP; i++) fn()

  const times: number[] = []
  for (let i = 0; i < RUNS; i++) {
    const t0 = performance.now()
    fn()
    times.push(performance.now() - t0)
  }

  times.sort((a, b) => a - b)
  const median = times[Math.floor(times.length / 2)]!
  log(`${label}: ${median.toFixed(2)}ms`)
  return median
}

const sampleTexts = [
  'Hey!',
  'Sure, let me check on that and get back to you.',
  'The quick brown fox jumps over the lazy dog and keeps running far away across the meadow until it reaches the edge of the forest.',
  'AGI 春天到了. بدأت الرحلة 🚀 This is a mixed-script message with emoji and multiple writing systems.',
  'ok',
  'I think we should reconsider the architecture here. The current approach has several issues that will compound over time, especially around state management and data consistency.',
]

function buildMockMessages(count: number): HeightFn[] {
  const items: HeightFn[] = []
  for (let i = 0; i < count; i++) {
    const t = sampleTexts[i % sampleTexts.length]!
    const hasImage = i % 7 === 0
    const children: HeightFn[] = [
      fixed(18),
      text(t, FONT, LINE_HEIGHT),
    ]
    if (hasImage) {
      children.push(image(800, 600))
    }
    items.push(pad(stack(children, 4), 12))
  }
  return items
}

async function runBenchmarks(): Promise<void> {
  log('Building corpus...')

  const items = buildMockMessages(ITEM_COUNT)
  log(`Built ${items.length} message HeightFns\n`)

  bench(`scrollGeometry(${ITEM_COUNT} items, 400px)`, () => {
    scrollGeometry(items, 400)
  })

  const geo = scrollGeometry(items, 400)
  bench(`resize(${ITEM_COUNT} items, 400→600px)`, () => {
    geo.resize(600)
  })

  bench(`visibleRange (${ITEM_COUNT} items)`, () => {
    geo.visibleRange(50000, 800)
  })

  const singleItem = items[3]!
  bench('single heightFn(400) x10000', () => {
    for (let i = 0; i < 10000; i++) singleItem(400)
  })

  // DOM comparison
  log('\n--- DOM comparison ---')
  const domContainer = document.createElement('div')
  domContainer.style.position = 'absolute'
  domContainer.style.left = '-9999px'
  domContainer.style.width = '400px'
  document.body.appendChild(domContainer)

  const domElements: HTMLDivElement[] = []
  for (let i = 0; i < 500; i++) {
    const t = sampleTexts[i % sampleTexts.length]!
    const el = document.createElement('div')
    el.style.padding = '12px'
    el.style.boxSizing = 'border-box'
    const inner = document.createElement('div')
    inner.style.font = FONT
    inner.style.lineHeight = `${LINE_HEIGHT}px`
    inner.textContent = t
    el.appendChild(inner)
    domContainer.appendChild(el)
    domElements.push(el)
  }

  bench('DOM getBoundingClientRect (500 items)', () => {
    let total = 0
    for (const el of domElements) {
      total += el.getBoundingClientRect().height
    }
    return total
  })

  document.body.removeChild(domContainer)
  log('\nDone.')
}

runBenchmarks()
