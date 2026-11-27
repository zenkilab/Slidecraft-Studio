// Usage: pnpm build && pnpm smoke   (serves dist/ under /Slidecraft-Studio/ to mimic GitHub Pages)
import { chromium } from 'playwright-core'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const PREFIX = '/Slidecraft-Studio/'
const dist = path.resolve('dist')
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.txt': 'text/plain' }
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0])
  const f = path.join(dist, p.startsWith(PREFIX) ? p.slice(PREFIX.length) || 'index.html' : '__none__')
  if (!f.startsWith(dist) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end() }
  res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(res)
}).listen(0)
const base = `http://localhost:${server.address().port}${PREFIX}`

const results = []
const check = (name, ok, detail = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`) }

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
const routes = ['', '#/services', '#/how-it-works', '#/portfolio', '#/pricing', '#/contact']

for (const [vp, size] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const page = await (await browser.newContext({ viewport: size })).newPage()
  const errors = [], failed = []
  page.on('console', m => m.type() === 'error' && errors.push(m.text() + ' @ ' + m.location().url))
  page.on('pageerror', e => errors.push(String(e)))
  page.on('requestfailed', r => failed.push(r.url()))
  page.on('response', r => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`))

  for (const r of routes) {
    await page.goto(base + r, { waitUntil: 'networkidle' })
    await page.reload({ waitUntil: 'networkidle' }) // refresh behaviour
    check(`${vp} direct+refresh ${r || '#/'}`, await page.locator('main h1').first().isVisible())
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    check(`${vp} no horizontal overflow ${r || '#/'}`, !overflow)
  }

  // nav click, back/forward
  await page.goto(base, { waitUntil: 'networkidle' })
  if (vp === 'mobile') await page.locator('header button.md\\:hidden').click()
  const scope = vp === 'mobile' ? page.locator('header div.md\\:hidden') : page.locator('header')
  await scope.getByRole('button', { name: 'Pricing', exact: true }).first().click()
  check(`${vp} nav click -> #/pricing`, page.url().endsWith('#/pricing'))
  await page.goBack()
  check(`${vp} back returns to home`, !page.url().includes('#/pricing') && await page.getByText('win the room.').isVisible())
  await page.goForward()
  check(`${vp} forward returns to pricing`, page.url().endsWith('#/pricing'))

  // keyboard: Tab reaches a focusable nav control
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  check(`${vp} keyboard Tab focuses header control`, await page.evaluate(() => !!document.activeElement?.closest('header')))

  if (vp === 'desktop') {
    // portfolio filter
    await page.goto(base + '#/portfolio', { waitUntil: 'networkidle' })
    const before = await page.locator('main img').count()
    await page.locator('main').getByRole('button', { name: 'Sales', exact: true }).click()
    const after = await page.locator('main img').count()
    check('portfolio filter reduces cards', after > 0 && after < before, `${before}->${after}`)

    // contact form must not claim delivery
    await page.goto(base + '#/contact', { waitUntil: 'networkidle' })
    await page.getByPlaceholder('Sarah Chen').fill('Test')
    await page.getByPlaceholder('sarah@acmecorp.com').fill('t@example.com')
    await page.locator('select[required]').selectOption({ index: 1 })
    await page.getByRole('button', { name: /Submit Project Brief/ }).click()
    check('contact form shows honest preview notice', await page.getByText('nothing was sent').isVisible())
  }
  const ownFailed = failed.filter(u => u.includes('localhost'))
  check(`${vp} no console errors`, errors.length === 0, errors.slice(0, 2).join(' | '))
  check(`${vp} no failed local requests`, ownFailed.length === 0, ownFailed.join(' '))
  console.log(`INFO  ${vp} failed external requests: ${failed.filter(u => !u.includes('localhost')).length}`)
}
await browser.close(); server.close()

// production bundle must not reference localhost
const leaks = fs.readdirSync(path.join(dist, 'assets')).filter(f => /localhost/.test(fs.readFileSync(path.join(dist, 'assets', f), 'utf8')))
check('dist has no localhost references', leaks.length === 0, leaks.join(','))
const failedN = results.filter(r => !r).length
console.log(`\n${results.length - failedN}/${results.length} passed`)
process.exit(failedN ? 1 : 0)
