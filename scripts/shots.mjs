// Usage: node scripts/shots.mjs <baseUrl> <outDir>
// Captures all six pages at 4 viewports by clicking the real nav (works for state- and hash-routed builds).
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const [base, out] = process.argv.slice(2)
fs.mkdirSync(out, { recursive: true })
const viewports = { desktop: [1440, 900], large: [1920, 1080], tablet: [768, 1024], mobile: [390, 844] }
const pages = [['home', null], ['services', 'Services'], ['how-it-works', 'How It Works'], ['portfolio', 'Portfolio'], ['pricing', 'Pricing'], ['contact', 'Start a Project']]

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
for (const [vp, [width, height]] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  for (const [name, label] of pages) {
    await page.goto(base, { waitUntil: 'networkidle' })
    if (label) {
      if (width < 768) await page.locator('header button.md\\:hidden').click()
      const scope = width < 768 ? page.locator('header div.md\\:hidden') : page.locator('header')
      await scope.getByRole('button', { name: label, exact: true }).first().click()
    }
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(800)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({ path: `${out}/${vp}-${name}.png`, fullPage: true, animations: 'disabled' })
  }
  await ctx.close()
}
await browser.close()
console.log('done', out)
