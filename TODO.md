Current priorities:

1. Establish accuracy baseline
   - Run accuracy sweep in Chrome, Safari, Firefox
   - Check in accuracy JSON snapshots
   - Fix any mismatches found

2. Establish benchmark baseline
   - Run benchmark page, capture snapshots
   - Compare against DOM measurement baseline

3. Expand corpus
   - Add more text varieties (CJK, Arabic, emoji)
   - Add nested container test cases
   - Add asymmetric padding cases

Not worth doing right now:

- flex-direction: row (width negotiation is not closed-form)
- display: grid
- Margin collapse
- Inline layout
- Server-side canvas support

Open design questions:

- Whether sub-pixel tolerance should be browser-specific (like pretext's line-fit epsilon)
- Whether zero-height items (fixed(0)) should be optimized away in scroll geometry
- Whether ScrollGeometry mutations should use structural sharing instead of recomputation
