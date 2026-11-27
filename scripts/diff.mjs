// Usage: node scripts/diff.mjs <dirA> <dirB>  — pixel diff of same-named PNGs (ignores height-equal check failures by reporting them)
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'
import fs from 'node:fs'
const [a, b] = process.argv.slice(2)
let bad = 0
for (const f of fs.readdirSync(a).filter(f => f.endsWith('.png'))) {
  const A = PNG.sync.read(fs.readFileSync(`${a}/${f}`)), B = PNG.sync.read(fs.readFileSync(`${b}/${f}`))
  if (A.width !== B.width || A.height !== B.height) { console.log(`FAIL ${f} size ${A.width}x${A.height} vs ${B.width}x${B.height}`); bad++; continue }
  const n = pixelmatch(A.data, B.data, null, A.width, A.height, { threshold: 0.1 })
  const pct = (100 * n / (A.width * A.height)).toFixed(3)
  console.log(`${n ? 'DIFF' : 'SAME'} ${f} ${n}px (${pct}%)`); if (n) bad++
}
process.exit(bad ? 1 : 0)
