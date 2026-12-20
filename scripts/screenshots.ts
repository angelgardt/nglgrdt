// Снимки страниц относительно base. Без аргументов снимаем только витрину.
import { checkGuide } from './check-guide.ts'
import { mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dev } from 'astro'
import { chromium } from 'playwright'
import { buildHref } from '../src/lib/links.ts'
import config from '../astro.config.ts'

const paths = process.argv.slice(2)
if (!paths.length) paths.push('/styleguide/')
const server = await dev({
  server: { host: '127.0.0.1', port: 4387 },
  devToolbar: { enabled: false },
})
try {
  const browser = await chromium.launch({
    channel: existsSync(chromium.executablePath()) ? undefined : 'chrome',
  })
  try {
    await mkdir('screenshots', { recursive: true })
    for (const path of paths) {
      const url = new URL(
        buildHref(config.base ?? '/', path),
        'http://127.0.0.1:' + server.address.port,
      )
      const name = url.pathname.split('/').filter(Boolean).join('-')
      for (const theme of ['light', 'dark'] as const) {
        const page = await browser.newPage({ colorScheme: theme, reducedMotion: 'reduce' })
        const errors: string[] = []
        page.on('pageerror', (e) => errors.push(e.message))
        for (const width of [360, 768, 1280, 1920]) {
          await page.setViewportSize({ width, height: 900 })
          const response = await page.goto(url.href)
          if (!response?.ok() && path !== '/404.html') throw Error('Не удалось открыть ' + url.href)
          await page.locator('#theme').waitFor({ state: 'visible', timeout: 8000 })
          await page.evaluate(async () => {
            await document.fonts.ready
            await Promise.all([...document.images].map((img) => img.decode()))
          })
          if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
            throw Error('Горизонтальная прокрутка ' + path + ' ' + width)
          if (errors.length) throw Error(errors.join('\n'))
          const file = 'screenshots/' + name + '-' + width + '-' + theme + '.png'
          await page.screenshot({ path: file, fullPage: true, animations: 'disabled' })
          console.log(file)
        }
        await page.close()
      }
      if (path === '/styleguide/') {
        await checkGuide(browser, url.href)
      }
    }
  } finally {
    await browser.close()
  }
} finally {
  await server.stop()
}
