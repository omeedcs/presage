## Presage

Height prediction engine for content-driven UIs. Built on @chenglou/pretext.

### Commands

- `bun install` — install dependencies
- `bun start` — dev server at localhost:3001
- `bun test` — run unit tests
- `bun run check` — typecheck
- `bun run build:package` — emit dist/ for publishing

### Important files

- `src/presage.ts` — public API: HeightFn type, primitives, combinators, re-exports
- `src/scroll.ts` — ScrollGeometry: prefix sums, binary search, visible range, mutations
- `src/presage.test.ts` — unit tests for primitives and combinators
- `src/scroll.test.ts` — unit tests for scroll geometry
- `src/test-data.ts` — shared corpus for accuracy verification
- `pages/accuracy.ts` — browser verification sweep
- `pages/benchmark.ts` — performance comparison page
- `pages/demos/virtualized-chat.ts` — 10k message chat demo

### Implementation notes

- `HeightFn = (containerWidth: number) => number` is the core type. Everything composes through it.
- Primitives do expensive work at creation time (text calls pretext's prepare()). The returned function is pure arithmetic.
- Pretext is a peer dependency. Presage owns composition, not text measurement.
- Keep `.js` specifiers in `.ts` source imports (runtime-honest ESM, same pattern as pretext).
- ScrollGeometry returns are immutable. Each mutation returns a new instance.
- `visibleRange` is O(log n) via binary search on prefix sums.
- Browser accuracy harness follows pretext's pattern: render real DOM, measure, compare.
- Target CSS config: `display: block/flex-column`, `box-sizing: border-box`, `gap`, no margin collapse.
