# Presage

Height prediction engine for content-driven UIs. Predicts exact pixel heights of content blocks (text + images + padding + nesting) at any container width — without DOM rendering, without layout reflow, using pure arithmetic.

Built on [@chenglou/pretext](https://github.com/chenglou/pretext) for text measurement. Everything above text is simple composition.

## Installation

```sh
npm install presage @chenglou/pretext
```

## API

### Primitives

```ts
import { text, image, fixed, spacer } from 'presage'

// Text block — uses pretext internally
const h1 = text('Hello world', '16px Inter', 20)
h1(400)  // → exact pixel height at 400px width

// Image — aspect ratio arithmetic, capped at intrinsic size
const h2 = image(800, 600)
h2(400)  // → 300

// Constant height
const h3 = fixed(40)
h3(400)  // → 40
```

### Combinators

```ts
import { stack, pad, constrain, conditional } from 'presage'

// Vertical stacking with gap
const card = pad(stack([
  text(author, 'bold 14px Inter', 18),
  text(body, '16px Inter', 20),
  image(800, 600),
], 4), 12)

card(400)  // → exact pixel height of the whole card at 400px

// Responsive breakpoints
const responsive = conditional(
  (w) => w >= 600,
  card,           // wide layout
  fixed(0),       // narrow: hide
)
```

### Scroll Geometry

```ts
import { scrollGeometry } from 'presage'

const items = messages.map(m => /* build HeightFn for each */)
const geo = scrollGeometry(items, containerWidth)

geo.totalHeight                              // exact total scroll height
geo.visibleRange(scrollTop, viewportHeight)   // { start, end } — O(log n)
geo.offsetOf(index)                          // scroll-to-item
geo.indexAt(scrollY)                         // which item at position
geo.resize(newWidth)                         // recompute all heights, <5ms for 10k
```

## Develop

```sh
bun install
bun start              # dev server at localhost:3001
bun test               # unit tests
```

## Credits

Built on [pretext](https://github.com/chenglou/pretext) by Cheng Lou.
