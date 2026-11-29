// Run with: npm run check:contrast
// Fails if any declared colour pair is below its WCAG 2.2 AA threshold.
import { looks, lookNames, contrastPairs, type ThemeName } from '../src/tokens.ts';
import { contrast, formatRatio } from '../src/lib/contrast.ts';

let failed = 0;
for (const look of lookNames) {
  for (const theme of ['light', 'dark'] as ThemeName[]) {
    const color = looks[look].color[theme];
    for (const p of contrastPairs) {
      const r = contrast(color[p.fg], color[p.bg]);
      const ok = r >= p.min;
      if (!ok) failed++;
      console.log(`${ok ? 'pass' : 'FAIL'}  ${look.padEnd(6)} ${theme.padEnd(5)} ${p.fg.padEnd(12)} on ${p.bg.padEnd(9)} ${formatRatio(r).padStart(8)}  (min ${p.min}:1)  ${p.use}`);
    }
  }
}
if (failed) {
  console.error(`\n${failed} pair(s) below threshold.`);
  process.exit(1);
}
console.log('\nAll pairs meet WCAG 2.2 AA.');
