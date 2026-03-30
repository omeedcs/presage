import { prepareWithSegments, layoutNextLine } from '@chenglou/pretext'
import type { PreparedTextWithSegments, LayoutCursor } from '@chenglou/pretext'

// ---------------------------------------------------------------------------
// Default text — original literary prose about the sea and an old fisherman
// ---------------------------------------------------------------------------

const DEFAULT_TEXT = `The old man had been watching the sea long enough to know it kept no promises. Each morning he would carry his nets down the stone path to the water's edge, and each morning the sea would offer him something new to decipher — a shift in color at the horizon, a restlessness in the cormorants, a particular weight in the salt air that settled on his tongue like a word he could not quite recall.

His name was Aurelio, though the younger fishermen had taken to calling him simply the old one, el viejo, as though age were his most distinguishing feature. He did not mind. He had been called worse by the sea itself, which had no patience for vanity or sentiment, and he had learned to take its indifference as a kind of education.

For thirty-one years he had fished these waters, the same stretch of Atlantic coast where his father had taught him to read the current by the angle at which a gull folded its wings before landing, and where his father's father had drowned one November when the swells came up fast from the southwest without warning. The sea remembered none of this. That was one of the things Aurelio respected about it.

This particular autumn had been difficult. The mackerel had moved early, following some deep-water temperature shift that the old man understood only in the abstract, the way a person understands grief before they have fully experienced it. The sardines, at least, were still running, and he had made enough over the summer to last through the cold months if he was careful. But it was not the money that troubled him. It was the quality of the light.

Something had changed in how the evening light fell across the water in September. It came lower and more amber, as though refracted through a substance thicker than air, and it painted the wave faces in colors he could not remember seeing in quite that combination before — the green of old glass, the particular copper of oxidized bronze, and underneath both of these a darkness so uniform it seemed deliberate, like paint applied with intent. He had mentioned this to his neighbor Catarina, who grew vegetables and kept three chickens and had no particular relationship with the sea, and she had looked at him the way the young always look at the old when they suspect that age is beginning to affect the senses. He had not mentioned it again.

He was not lonely, precisely. Loneliness required a memory of company, and Aurelio had grown so accustomed to solitude that its absence would have been the stranger sensation. His wife had died eight years ago, and his son had moved to the city where there was work, and his daughter had married a man from the north and lived now in a place where the winters came in over flat land without the softening effect of water. He spoke to them on the telephone. He heard in their voices the faint apologetic quality of people who have chosen a life they know would disappoint someone, and he tried to make clear by his own tone that they had not disappointed him. He was not certain he succeeded.

The boat was old too, though not as old as Aurelio. He had built it himself in his late thirties, during a period when he had money and optimism and a clearer sense than he possessed now of what he was capable of producing with his hands. It was a small open boat, fifteen feet, painted the blue of old forget-me-nots and kept in reasonable condition through the kind of persistent minor maintenance that is indistinguishable from habit. The engine was newer, replaced after the storm twelve years ago that had taken the old one off the stern mount entirely, and it ran reliably enough that Aurelio no longer said prayers over it, which he took as a sign of either confidence or complacency and was not entirely sure which.

On a morning in late October, the old man set out earlier than usual. The sky was still violet at the edges when he pushed away from the quay, the water black and perfectly still in the harbor, the lights of the town reflected in it like a second town built upside down and underwater. He had dreamed again of his wife, which was not unusual — she appeared in his dreams with a frequency that increased rather than decreased with the years, as though distance were being annulled rather than accumulated — but in this dream she had been standing at the bow of a ship he did not recognize, and she had been pointing at something in the water that he could not see, and when he had called to her asking what she was pointing at, she had turned toward him with an expression not of happiness or sadness but of great and specific attention, as though he were the thing she was trying to show him.

The sea outside the harbor was different from the sea inside it. This had always struck him as obvious but somehow still profound, like many obvious things. Inside the harbor the water was tame and purposeful, contained by walls that men had built with a specific intention. Outside, the water answered to nothing but itself — to the wind and the moon and the tidal pull of a body it had been in relation with for longer than any human consciousness could hold. When Aurelio motored out through the harbor mouth in the early morning dark, he felt the change as a physical sensation, the way the boat lifted differently under him, the way the swells had a periodicity and a presence that the harbor water did not.

He went out two kilometers and dropped anchor to wait for the light. This was not strictly necessary for fishing, but it was what he did. He had been doing it for years, and he had arrived at a belief — not quite a conviction, but a settled feeling — that the transition from darkness to light over open water was worth witnessing as many times as a person had the opportunity to witness it. Each transition was slightly different. Today the light came up through a thin overcast that turned the sky from black to a milky pewter, the sun never precisely appearing but making its presence known by degrees, until there was a moment when he realized that he could see his own hands on the gunwale without any uncertainty, and that was dawn.

The mackerel had indeed moved on. He spent three hours working the water without significant result, catching a few small ones and throwing them back, watching the line go down into depths where the color changed from green to blue to something that was no longer blue at all but simply an absence of light. He did not mind. Fishing without catching was still fishing, still the application of intention to a medium that would accept or reject it on its own terms, and there was a kind of dignity in that which he had come, slowly, to value.

Around midmorning the wind came up from the northwest, cold and direct, with a smell in it of something colder still — the first real breath of winter, the season announcing itself. The old man had been expecting it. He had felt it coming for days in the way his knuckles ached and in the particular restlessness of the birds. He turned the boat for home, running with the wind, and watched the town grow from a pale smudge on the horizon into a specific arrangement of white walls and red roofs and the dark line of the quay.

He thought, as he often thought on the return journey, about what it meant to keep returning to the same place. There was a version of this that was mere habit, a groove worn into behavior by repetition until behavior required no decision. But he suspected — and this was not modesty but something closer to accuracy — that his own returning was something other than that. Each time he came back to the harbor he was not the same man who had left it, and the harbor was not exactly the same harbor. Small changes accumulated. A boat repainted. A new family at the house above the quay. A winter that came earlier than expected. These things added up to something, though he could not have said precisely what. Perhaps to a life. Perhaps only to a series of mornings in which he had been present and paying attention, which he had come to think might be the same thing.

Catarina was on the quay when he came in, feeding her chickens with bread she had brought in a paper bag, the chickens clustering around her feet with the single-minded purposefulness that Aurelio had always found chickens to possess in quantities that most other creatures lacked. She asked him how it had gone. He told her about the mackerel. She made a face that suggested sympathy without requiring understanding. He tied up the boat and cleaned the few fish he had caught and washed his hands in the cold water of the quay tap and went home through the narrow streets as the first drops of rain began to fall.

In the house he made coffee and sat at the kitchen table and looked out the window at the sea. The light was going now, the overcast thickening, the water turning from pewter to lead. He thought about his wife pointing at something he could not see. He thought about the particular amber quality of the September light. He thought about the mackerel and their deep-water temperature shifts and the cold that was coming and the fact that he was old and still here, still showing up at the water's edge each morning with his nets, still paying attention to what the sea had to say, even when it said nothing he could understand.

This seemed, on balance, like the right way to spend a life.`

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Obstacle = {
  id: number
  shape: 'circle' | 'rectangle'
  x: number    // center X in document coords (relative to river div left)
  y: number    // center Y in document coords (relative to river div top)
  width: number
  height: number
}

type RenderedLine = {
  text: string
  x: number  // left offset within text column
  y: number  // top offset within text column
  width: number
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const FONT = '18px Georgia, "Times New Roman", serif'
const LINE_HEIGHT = 28
const COLUMN_PADDING_TOP = 80  // space below fixed toolbar
const COLUMN_PADDING_BOTTOM = 40
const OBSTACLE_PADDING = 12   // px of clearance around each obstacle
const COLUMN_WIDTH = 680       // max-width of #river

// ---------------------------------------------------------------------------
// DOM refs
// ---------------------------------------------------------------------------

const riverEl = document.getElementById('river')!
const textColumnEl = document.getElementById('text-column')!
const perfCounterEl = document.getElementById('perf-counter')!
const btnCircle = document.getElementById('btn-circle') as HTMLButtonElement
const btnRect = document.getElementById('btn-rect') as HTMLButtonElement
const btnScatter = document.getElementById('btn-scatter') as HTMLButtonElement
const btnClear = document.getElementById('btn-clear') as HTMLButtonElement
const btnPaste = document.getElementById('btn-paste') as HTMLButtonElement
const pasteOverlay = document.getElementById('paste-overlay') as HTMLDivElement
const pasteInput = document.getElementById('paste-input') as HTMLTextAreaElement
const pasteClose = document.getElementById('paste-close') as HTMLButtonElement

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

let currentShape: 'circle' | 'rectangle' = 'circle'
let obstacles: Obstacle[] = []
let nextId = 1
let prepared: PreparedTextWithSegments = prepareWithSegments(DEFAULT_TEXT, FONT)

// Drag state
let dragging: { id: number; offsetX: number; offsetY: number } | null = null
let rafPending = false

// Line DOM node pool to avoid GC churn
const linePool: HTMLDivElement[] = []
let activeLineCount = 0

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------

/** Return the actual column width — capped to viewport */
function getColumnWidth(): number {
  return Math.min(COLUMN_WIDTH, riverEl.clientWidth)
}

/**
 * For a text line occupying [lineY, lineY+LINE_HEIGHT) in the column's
 * coordinate system, compute the available width and left X offset after
 * subtracting all obstacle exclusions.
 *
 * Strategy (v1 spec): obstacles that are left-of-center push the text X
 * rightward; obstacles that are right-of-center reduce available width.
 * Center-stradling obstacles are treated as right-side exclusions.
 *
 * For circles, compute the chord width at the line's Y mid-point.
 */
function computeLineGeometry(
  lineY: number,
  obstacles: Obstacle[],
  columnWidth: number,
): { availableWidth: number; xOffset: number } {
  const lineMidY = lineY + LINE_HEIGHT / 2
  const lineTop = lineY
  const lineBot = lineY + LINE_HEIGHT

  let leftExclusion = 0   // rightmost point of left-side obstacles
  let rightExclusion = 0  // how much is cut from the right

  for (const obs of obstacles) {
    const obsTop = obs.y - obs.height / 2
    const obsBot = obs.y + obs.height / 2

    // Does this obstacle's vertical span overlap the line band?
    if (obsBot < lineTop || obsTop > lineBot) continue

    let obsLeft: number
    let obsRight: number

    if (obs.shape === 'circle') {
      const r = obs.width / 2
      const dy = Math.abs(obs.y - lineMidY)
      if (dy >= r) continue
      const chordHalf = Math.sqrt(r * r - dy * dy)
      obsLeft = obs.x - chordHalf - OBSTACLE_PADDING
      obsRight = obs.x + chordHalf + OBSTACLE_PADDING
    } else {
      obsLeft = obs.x - obs.width / 2 - OBSTACLE_PADDING
      obsRight = obs.x + obs.width / 2 + OBSTACLE_PADDING
    }

    const center = columnWidth / 2
    if (obs.x < center) {
      // Left-side obstacle: push text start rightward
      leftExclusion = Math.max(leftExclusion, obsRight)
    } else {
      // Right-side obstacle: cut available width
      rightExclusion = Math.max(rightExclusion, columnWidth - obsLeft)
    }
  }

  const xOffset = Math.max(0, leftExclusion)
  const availableWidth = Math.max(40, columnWidth - xOffset - rightExclusion)
  return { availableWidth, xOffset }
}

// ---------------------------------------------------------------------------
// Reflow
// ---------------------------------------------------------------------------

function reflow(): void {
  const t0 = performance.now()
  const columnWidth = getColumnWidth()

  let cursor: LayoutCursor = { segmentIndex: 0, graphemeIndex: 0 }
  let y = COLUMN_PADDING_TOP
  const lines: RenderedLine[] = []

  while (true) {
    const { availableWidth, xOffset } = computeLineGeometry(y, obstacles, columnWidth)
    const line = layoutNextLine(prepared, cursor, availableWidth)
    if (line === null) break
    lines.push({ text: line.text, x: xOffset, y, width: line.width })
    cursor = line.end
    y += LINE_HEIGHT
  }

  renderLines(lines, y + COLUMN_PADDING_BOTTOM)
  perfCounterEl.textContent = `reflow: ${(performance.now() - t0).toFixed(1)}ms`
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function getOrCreateLineEl(index: number): HTMLDivElement {
  if (index < linePool.length) {
    return linePool[index]!
  }
  const el = document.createElement('div')
  el.className = 'text-line'
  linePool.push(el)
  return el
}

function renderLines(lines: RenderedLine[], totalHeight: number): void {
  // Attach new line elements as needed
  for (let i = activeLineCount; i < lines.length; i++) {
    const el = getOrCreateLineEl(i)
    textColumnEl.appendChild(el)
  }

  // Update all active lines
  for (let i = 0; i < lines.length; i++) {
    const el = linePool[i]!
    const line = lines[i]!
    el.textContent = line.text
    el.style.left = `${line.x}px`
    el.style.top = `${line.y}px`
  }

  // Hide excess line elements
  for (let i = lines.length; i < activeLineCount; i++) {
    const el = linePool[i]!
    el.textContent = ''
    el.style.top = '-9999px'
  }

  activeLineCount = lines.length
  textColumnEl.style.height = `${totalHeight}px`

  // Sync obstacle DOM elements
  renderObstacles()
}

// ---------------------------------------------------------------------------
// Obstacle DOM
// ---------------------------------------------------------------------------

const obstacleEls = new Map<number, HTMLDivElement>()

function renderObstacles(): void {
  const seen = new Set<number>()

  for (const obs of obstacles) {
    seen.add(obs.id)
    let el = obstacleEls.get(obs.id)
    if (el === undefined) {
      el = document.createElement('div')
      el.className = `obstacle ${obs.shape}`
      el.dataset['id'] = String(obs.id)
      riverEl.appendChild(el)
      obstacleEls.set(obs.id, el)
      attachObstacleEvents(el)
    }
    el.style.width = `${obs.width}px`
    el.style.height = `${obs.height}px`
    el.style.left = `${obs.x - obs.width / 2}px`
    el.style.top = `${obs.y - obs.height / 2}px`
    if (obs.shape === 'circle') {
      el.style.borderRadius = '50%'
    } else {
      el.style.borderRadius = '8px'
    }
  }

  // Remove stale elements
  for (const [id, el] of obstacleEls) {
    if (!seen.has(id)) {
      riverEl.removeChild(el)
      obstacleEls.delete(id)
    }
  }
}

// ---------------------------------------------------------------------------
// Obstacle interaction
// ---------------------------------------------------------------------------

function attachObstacleEvents(el: HTMLDivElement): void {
  el.addEventListener('mousedown', onObstacleMousedown)
  el.addEventListener('wheel', onObstacleWheel, { passive: false })
  el.addEventListener('contextmenu', onObstacleContextmenu)
}

function getObstacleId(el: HTMLDivElement): number {
  return Number(el.dataset['id'])
}

function onObstacleMousedown(e: MouseEvent): void {
  e.stopPropagation()
  if (e.button !== 0) return
  const el = e.currentTarget as HTMLDivElement
  const id = getObstacleId(el)
  const obs = obstacles.find(o => o.id === id)
  if (obs === undefined) return
  dragging = {
    id,
    offsetX: e.clientX - obs.x,
    offsetY: e.clientY - obs.y + window.scrollY,
  }
  el.classList.add('dragging')
  e.preventDefault()
}

function onObstacleWheel(e: WheelEvent): void {
  e.preventDefault()
  e.stopPropagation()
  const el = e.currentTarget as HTMLDivElement
  const id = getObstacleId(el)
  const idx = obstacles.findIndex(o => o.id === id)
  if (idx === -1) return
  const obs = obstacles[idx]!
  const delta = e.deltaY > 0 ? 10 : -10
  const newSize = Math.min(400, Math.max(40, obs.width + delta))
  obstacles[idx] = { ...obs, width: newSize, height: newSize }
  scheduleReflow()
}

function onObstacleContextmenu(e: MouseEvent): void {
  e.preventDefault()
  e.stopPropagation()
  const el = e.currentTarget as HTMLDivElement
  const id = getObstacleId(el)
  obstacles = obstacles.filter(o => o.id !== id)
  scheduleReflow()
}

// ---------------------------------------------------------------------------
// Document-level events
// ---------------------------------------------------------------------------

document.addEventListener('mousemove', (e: MouseEvent) => {
  if (dragging === null) return
  const idx = obstacles.findIndex(o => o.id === dragging!.id)
  if (idx === -1) return
  const obs = obstacles[idx]!
  obstacles[idx] = {
    ...obs,
    x: e.clientX - dragging.offsetX,
    y: e.clientY - dragging.offsetY + window.scrollY,
  }
  scheduleReflow()
})

document.addEventListener('mouseup', () => {
  if (dragging === null) return
  const el = obstacleEls.get(dragging.id)
  el?.classList.remove('dragging')
  dragging = null
})

/** Click on the river background to place an obstacle */
riverEl.addEventListener('click', (e: MouseEvent) => {
  // Ignore clicks that hit obstacles or toolbar
  if ((e.target as HTMLElement).closest('.obstacle') !== null) return
  if ((e.target as HTMLElement).closest('#toolbar') !== null) return

  const rect = riverEl.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top + window.scrollY

  const size = currentShape === 'circle' ? 100 : 120
  obstacles.push({
    id: nextId++,
    shape: currentShape,
    x,
    y,
    width: size,
    height: currentShape === 'circle' ? size : Math.round(size * 0.6),
  })
  scheduleReflow()
})

// ---------------------------------------------------------------------------
// Toolbar
// ---------------------------------------------------------------------------

btnCircle.addEventListener('click', () => {
  currentShape = 'circle'
  btnCircle.classList.add('active')
  btnRect.classList.remove('active')
})

btnRect.addEventListener('click', () => {
  currentShape = 'rectangle'
  btnRect.classList.add('active')
  btnCircle.classList.remove('active')
})

btnScatter.addEventListener('click', () => {
  const columnWidth = getColumnWidth()
  const viewH = window.innerHeight
  const count = 8 + Math.floor(Math.random() * 3) // 8-10
  for (let i = 0; i < count; i++) {
    const shape: 'circle' | 'rectangle' = Math.random() < 0.5 ? 'circle' : 'rectangle'
    const size = 60 + Math.floor(Math.random() * 100)
    const x = size / 2 + Math.random() * (columnWidth - size)
    const y = COLUMN_PADDING_TOP + Math.random() * (viewH * 1.5)
    obstacles.push({
      id: nextId++,
      shape,
      x,
      y,
      width: size,
      height: shape === 'circle' ? size : Math.round(size * (0.5 + Math.random() * 0.5)),
    })
  }
  scheduleReflow()
})

btnClear.addEventListener('click', () => {
  obstacles = []
  scheduleReflow()
})

btnPaste.addEventListener('click', () => {
  pasteOverlay.removeAttribute('hidden')
  pasteInput.focus()
})

pasteClose.addEventListener('click', () => {
  pasteOverlay.setAttribute('hidden', '')
})

pasteOverlay.addEventListener('click', (e: MouseEvent) => {
  if (e.target === pasteOverlay) {
    pasteOverlay.setAttribute('hidden', '')
  }
})

pasteInput.addEventListener('input', () => {
  const newText = pasteInput.value.trim()
  if (newText.length === 0) return
  prepared = prepareWithSegments(newText, FONT)
  scheduleReflow()
})

// ---------------------------------------------------------------------------
// RAF scheduling
// ---------------------------------------------------------------------------

function scheduleReflow(): void {
  if (rafPending) return
  rafPending = true
  requestAnimationFrame(() => {
    rafPending = false
    reflow()
  })
}

// ---------------------------------------------------------------------------
// Resize observer
// ---------------------------------------------------------------------------

const resizeObserver = new ResizeObserver(() => {
  scheduleReflow()
})
resizeObserver.observe(riverEl)

// ---------------------------------------------------------------------------
// Initial render
// ---------------------------------------------------------------------------

reflow()
