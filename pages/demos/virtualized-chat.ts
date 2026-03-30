import { image, text, stack, pad, scrollGeometry } from '../../src/presage.js'
import type { HeightFn, ScrollGeometry } from '../../src/presage.js'

const FONT = '16px "Helvetica Neue", Helvetica, Arial, sans-serif'
const LINE_HEIGHT = 20
const AUTHOR_FONT = 'bold 14px "Helvetica Neue", Helvetica, Arial, sans-serif'
const AUTHOR_LINE_HEIGHT = 18
const MESSAGE_COUNT = 10_000
const OVERSCAN = 3

type Message = { author: string; body: string; imageW?: number; imageH?: number }

const authors = ['Alice', 'Bob', 'Charlie', 'Dana', 'Eve']
const bodies = [
  'Hey!',
  'Sure, let me check on that.',
  'The quick brown fox jumps over the lazy dog and keeps running far away across the meadow until it reaches the edge of the forest where a small cottage waits.',
  'AGI 春天到了. بدأت الرحلة 🚀',
  'ok',
  'I think we should reconsider the architecture here. The current approach has several issues that will compound over time.',
  'lol',
  'Can you send me that document? I need to review it before the meeting tomorrow morning. Also, please include the updated figures from last week.',
  '👍',
  'This is a medium-length message that tests wrapping behavior at various container widths without being too extreme in either direction.',
]

function generateMessages(count: number): Message[] {
  const msgs: Message[] = []
  for (let i = 0; i < count; i++) {
    const msg: Message = {
      author: authors[i % authors.length]!,
      body: bodies[i % bodies.length]!,
    }
    if (i % 11 === 0) {
      msg.imageW = 800
      msg.imageH = 600
    }
    msgs.push(msg)
  }
  return msgs
}

const messages = generateMessages(MESSAGE_COUNT)

function buildHeightFn(msg: Message): HeightFn {
  const children: HeightFn[] = [
    text(msg.author, AUTHOR_FONT, AUTHOR_LINE_HEIGHT),
    text(msg.body, FONT, LINE_HEIGHT),
  ]
  if (msg.imageW !== undefined && msg.imageH !== undefined) {
    children.push(image(msg.imageW, msg.imageH))
  }
  return pad(pad(stack(children, 4), 12), 12)
}

const t0 = performance.now()
const heightFns = messages.map(buildHeightFn)
const prepareTime = performance.now() - t0

const scrollContainer = document.getElementById('scroll-container')!
const scrollContent = document.getElementById('scroll-content')!
const headerEl = document.getElementById('header')!

let containerWidth = scrollContainer.clientWidth - 24
let geo: ScrollGeometry

function computeGeometry(): void {
  const t1 = performance.now()
  geo = scrollGeometry(heightFns, containerWidth)
  const layoutTime = performance.now() - t1
  scrollContent.style.height = `${geo.totalHeight}px`
  headerEl.textContent = `${MESSAGE_COUNT.toLocaleString()} messages | prepare: ${prepareTime.toFixed(1)}ms | layout: ${layoutTime.toFixed(2)}ms | total height: ${Math.round(geo.totalHeight).toLocaleString()}px`
}

computeGeometry()

let renderedRange = { start: -1, end: -1 }
const renderedElements = new Map<number, HTMLDivElement>()

function render(): void {
  const scrollTop = scrollContainer.scrollTop
  const viewportHeight = scrollContainer.clientHeight
  const { start: rawStart, end: rawEnd } = geo.visibleRange(scrollTop, viewportHeight)
  const start = Math.max(0, rawStart - OVERSCAN)
  const end = Math.min(messages.length, rawEnd + OVERSCAN)

  if (start === renderedRange.start && end === renderedRange.end) return

  for (const [idx, el] of renderedElements) {
    if (idx < start || idx >= end) {
      scrollContent.removeChild(el)
      renderedElements.delete(idx)
    }
  }

  for (let i = start; i < end; i++) {
    if (renderedElements.has(i)) continue

    const msg = messages[i]!
    const el = document.createElement('div')
    el.className = 'message'
    el.style.top = `${geo.offsetOf(i)}px`
    el.style.height = `${geo.heights[i]}px`

    let html = '<div class="message-inner">'
    html += `<div class="author">${msg.author}</div>`
    html += `<div class="body">${msg.body}</div>`
    if (msg.imageW !== undefined && msg.imageH !== undefined) {
      const imgHeight = Math.min(containerWidth - 48, msg.imageW) * (msg.imageH / msg.imageW)
      html += `<div class="image-placeholder" style="height:${imgHeight}px;margin-top:4px"></div>`
    }
    html += '</div>'
    el.innerHTML = html

    scrollContent.appendChild(el)
    renderedElements.set(i, el)
  }

  renderedRange = { start, end }
}

render()
scrollContainer.addEventListener('scroll', render, { passive: true })

const resizeObserver = new ResizeObserver(() => {
  const newWidth = scrollContainer.clientWidth - 24
  if (Math.abs(newWidth - containerWidth) < 1) return
  containerWidth = newWidth
  computeGeometry()
  renderedRange = { start: -1, end: -1 }
  for (const [, el] of renderedElements) scrollContent.removeChild(el)
  renderedElements.clear()
  render()
})
resizeObserver.observe(scrollContainer)
