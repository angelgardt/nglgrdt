import { strict as assert } from 'node:assert'
import type { Browser } from 'playwright'
import { buildHref } from '../src/lib/links.ts'

// Повторяем ключевые переходы из критериев приёмки на статической сборке.
export async function checkPages(browser: Browser, origin: string, base: string) {
  const link = (path: string) => buildHref(base, path)
  const url = (path: string) => origin + link(path)
  const page = await browser.newPage()
  page.setDefaultTimeout(5000)
  await page.goto(url('/'))
  assert.equal(await page.locator('header nav').count(), 0)
  assert.equal(await page.locator('main a[hreflang=ru]').getAttribute('href'), link('/ru/cv/'))
  assert.equal(await page.locator('link[hreflang]').count(), 2)
  await page.locator('header .lang').click()
  await page.waitForURL(url('/ru/'))
  assert.equal(await page.locator('link[hreflang]').count(), 2)
  await page.locator('a[href$="?tags=teaching"]').click()
  await page.waitForURL(url('/ru/cv/?tags=teaching'))
  const chip = (id: string) => page.locator('[data-filter="' + id + '"]')
  await page.waitForSelector('[data-filter=teaching][aria-pressed=true]')
  const row = (id: string) => page.locator('[data-row="' + id + '"]')
  assert(await row('profilum-product-researcher').isHidden())
  assert(await row('hse-psy-teacher').isVisible())
  assert(await page.locator('#education').isVisible())
  await chip('ux-research').click()
  assert(await row('profilum-product-researcher').isVisible())
  assert.equal(new URL(page.url()).searchParams.get('tags'), 'teaching,ux-research')
  await page.goBack()
  await page.waitForSelector('[data-filter=ux-research][aria-pressed=false]')
  await chip('all').click()
  assert(!new URL(page.url()).searchParams.has('tags'))
  const total = await page.locator('[data-row]').count()
  assert(total > 0)
  const sections = await page.locator('main section').count()
  for (const button of await page.locator('[data-filter]').all()) {
    await button.click()
    assert.equal(
      await page.locator('[data-subsection]:not([hidden]) > [data-timeline][hidden]').count(),
      0,
    )
    assert(
      await page.evaluate(() =>
        [...document.querySelectorAll('details[data-earlier]')].every((d) => {
          const count = d.querySelectorAll(':scope > [data-row]:not([hidden])').length
          return (
            d.hasAttribute('hidden') === !count &&
            Number(d.querySelector('summary span')?.textContent) === count
          )
        }),
      ),
    )
    assert.equal(
      await page.locator('main section:not([hidden])').count(),
      await page.locator('[data-target]:visible').count(),
    )
    await chip('all').click()
  }
  assert.equal(await page.locator('[data-target]:visible').count(), sections)
  await page.close()
  const plain = await browser.newPage({ javaScriptEnabled: false })
  await plain.goto(url('/ru/cv/?tags=teaching'))
  assert(await plain.locator('[data-cv-filter]').isHidden())
  assert.equal(await plain.locator('[data-row]').count(), total)
  assert.equal(await plain.locator('[data-row][hidden]').count(), 0)
  for (const summary of await plain.locator('summary').all()) {
    if (await summary.isVisible()) await summary.click()
  }
  assert.equal(await plain.locator('[data-row]:visible').count(), total)
  await plain.close()
  console.log(
    'Проверены языки, переход из карточки, фильтры, история браузера и доступность записей без JavaScript:',
    total,
  )
}
