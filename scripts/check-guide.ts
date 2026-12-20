// Проверка клавиатуры, тем и доступности примеров без JavaScript.
import { strict as assert } from 'node:assert'
import type { Browser } from 'playwright'

export async function checkGuide(browser: Browser, url: string) {
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    colorScheme: 'light',
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(5000)
  await page.goto(url)
  await page.waitForSelector('#theme')
  const key = (value: string) => page.keyboard.press(value)
  for (let i = 0; i < 3; i++) {
    await key('Tab')
    assert(
      await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle === 'solid'),
    )
  }
  assert(await page.locator('#mobile').evaluate((e) => e === document.activeElement))
  await key('Enter')
  assert(await page.locator('nav').isVisible())
  await key('Tab')
  assert(
    await page
      .locator('nav a')
      .first()
      .evaluate((e) => e === document.activeElement),
  )
  await key('Escape')
  assert(await page.locator('nav').isHidden())
  await key('Tab')
  await key('Tab')
  assert(await page.locator('#theme').evaluate((e) => e === document.activeElement))
  for (const mode of ['light', 'dark']) {
    await key('Space')
    assert.equal(await page.locator('html').getAttribute('data-theme'), mode)
  }
  const dark = await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor)
  await page.addInitScript(() => {
    const frames: string[] = []
    Object.assign(window, { framesSeen: frames })
    function record() {
      if (document.body) frames.push(getComputedStyle(document.body).backgroundColor)
      if (frames.length < 8) requestAnimationFrame(record)
    }
    requestAnimationFrame(record)
  })
  await page.reload()
  await page.waitForFunction(() => Reflect.get(window, 'framesSeen').length === 8)
  const colors: string[] = await page.evaluate(() => Reflect.get(window, 'framesSeen'))
  assert.deepEqual([...new Set(colors)], [dark])
  await page.locator('#theme').press('Enter')
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'system')
  const filter = page.locator('[data-filter=teaching]')
  await filter.press('Space')
  assert.equal(await filter.getAttribute('aria-pressed'), 'true')
  assert.equal(await page.locator('div[data-tags]:visible').count(), 1)
  await page.locator('[data-filter=all]').press('Enter')
  for (const summary of await page.locator('summary').all()) {
    await summary.press('Enter')
    assert(await summary.evaluate((el) => el.parentElement!.hasAttribute('open')))
  }
  for (const width of [360, 375, 414, 600, 767, 768, 820, 1023, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 })
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      'Переполнение при ширине ' + width,
    )
  }
  await page.close()
  const plain = await browser.newPage({
    javaScriptEnabled: false,
    colorScheme: 'dark',
    viewport: { width: 360, height: 800 },
  })
  await plain.goto(url)
  assert(await plain.locator('nav').isVisible())
  assert(await plain.locator('#theme').isHidden())
  assert(await plain.locator('.filters').isHidden())
  assert.equal(
    await plain.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor),
    dark,
  )
  await plain.close()
  console.log('Клавиатура, тема при перезагрузке, ширина и режим без JavaScript проверены.')
}
