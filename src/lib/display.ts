import { periodEnd, periodStart, PRESENT } from './dates.ts'
import type { Locale } from '../i18n/config.ts'
export interface Period {
  start?: string
  end?: string
  pinned?: boolean
}
type Visibility = { hidden?: boolean }
type Tagged = Visibility & { tags: string[] }

/** Сохраняет календарный день пользователя без сдвига часового пояса. */
export function localDay(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((v) => String(v).padStart(2, '0'))
    .join('-')
}

/** Убирает скрытые записи до группировки, сортировки и подсчёта. */
export function visible(item: Visibility) {
  return !item.hidden
}

function finish(p: Period) {
  const end = p.end ?? p.start
  return end === PRESENT ? Infinity : end ? periodEnd(end) : 0
}

/** Компаратор периодов от новых к старым. */
export function recentFirst(a: Period, b: Period) {
  return (
    finish(b) - finish(a) ||
    (b.start ? periodStart(b.start) : 0) - (a.start ? periodStart(a.start) : 0)
  )
}

/** Вычисляет отсутствующие даты позиции по запускам доступных курсов. */
export function positionPeriod(p: Period, courses: (Visibility & { runs: Period[] })[]): Period {
  if (p.start || p.end) return { start: p.start, end: p.end }
  const runs = courses.filter(visible).flatMap((c) => c.runs)
  const latest = runs.sort(recentFirst)[0]
  const start = runs
    .map((r) => r.start)
    .filter((s): s is string => !!s)
    .sort()[0]
  return { start, end: latest?.end ?? latest?.start }
}

/** Сравнивает с годовщиной последнего дня периода. Роли без дат идут в «Ранее». */
export function isEarlier(p: Period, today: string, years: number) {
  if (p.pinned || p.end === PRESENT) return false
  return finish(p) + years * 10000 < periodStart(today)
}

/** Любое совпадение среди тегов позиции и её видимых курсов. */
export function matchesTags(item: Tagged, selected: string[], courses: Tagged[] = []): boolean {
  return (
    visible(item) &&
    (!selected.length ||
      item.tags.some((t) => selected.includes(t)) ||
      courses.some((c) => matchesTags(c, selected)))
  )
}

type Publication = { year: number; status: string }
/** Работы на рассмотрении и в печати идут перед опубликованными. */
export function publicationsFirst(a: Publication, b: Publication) {
  return Number(a.status === 'published') - Number(b.status === 'published') || b.year - a.year
}

/** Возвращает начало подписи, которое следует выделить, без разметки HTML. */
export function authorHighlight(
  name: string,
  profile: { authorName: string; authorAliases?: string[] },
) {
  if (profile.authorAliases?.includes(name)) return name
  return name.split(/\s/)[0] === profile.authorName ? profile.authorName : ''
}

/** Сокращает повторяющиеся части двух дат одинаковой точности. */
export function formatPeriod({ start, end }: Period, locale: Locale = 'ru'): string {
  if (!start) return ''
  function label(value: string, omitYear = false) {
    const [year, month, day] = value.split('-').map(Number)
    if (!month) return value
    const date = new Date(Date.UTC(year, month - 1, day || 1))
    const parts = new Intl.DateTimeFormat(locale, {
      month: 'long',
      day: day ? 'numeric' : undefined,
      timeZone: 'UTC',
    }).formatToParts(date)
    const word = parts.find((p) => p.type === 'month')!.value
    return (day ? day + ' ' : '') + word + (omitYear ? '' : ' ' + year)
  }
  if (!end || start === end) return label(start)
  if (end === PRESENT)
    return label(start) + ' — ' + (locale === 'ru' ? 'по настоящее время' : 'present')
  if (start.length === 4 && end.length === 4) return start + '–' + end
  if (start.length === 10 && start.slice(0, 7) === end.slice(0, 7) && end.length === 10)
    return Number(start.slice(-2)) + '–' + label(end)
  return (
    label(start, start.length === end.length && start.slice(0, 4) === end.slice(0, 4)) +
    ' — ' +
    label(end)
  )
}
