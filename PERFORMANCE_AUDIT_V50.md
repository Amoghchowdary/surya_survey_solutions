# V50 Performance Audit

The user-reported PageSpeed Performance score before this pass was 76. V50 targets the largest obvious source-level opportunities without altering the approved design.

- Header brand mark: 986,652 B -> 31,654 B display asset (~96.8% reduction).
- Tablet hero: 664,202 B -> 276,306 B (~58.4% reduction).
- Mobile stage hero: 297,432 B -> 118,340 B (~60.2% reduction).
- Desktop hero selection capped at 429,832 B 2560px candidate instead of allowing 737,138 B 4K or 1,786,072 B 8K candidates.
- 6,683,317 B drone video is deferred until its section approaches the viewport.
- Gallery/project video metadata network requests are deferred until user interaction/browser demand.

The exact PageSpeed score is environment-dependent and must be re-measured after deployment because Lighthouse results vary with network, CPU, third-party scripts, cache state and field data.
