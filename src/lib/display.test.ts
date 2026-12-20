import { describe, it, expect } from 'vitest'
import {
  formatPeriod,
  recentFirst,
  isEarlier,
  positionPeriod,
  matchesTags,
  publicationsFirst,
  authorHighlight,
  visible,
  localDay,
} from './display.ts'

describe('Периоды на двух языках', () => {
  it.each([
    ['2023-09', '2024-01', 'сентябрь 2023 — январь 2024', 'September 2023 — January 2024'],
    ['2023-09', '2023-12', 'сентябрь — декабрь 2023', 'September — December 2023'],
    ['2023-09', '2023-09', 'сентябрь 2023', 'September 2023'],
    ['2021', '2023', '2021–2023', '2021–2023'],
    ['2021-10', 'present', 'октябрь 2021 — по настоящее время', 'October 2021 — present'],
    ['2024-03-01', '2024-03-14', '1–14 марта 2024', '1–14 March 2024'],
    ['2021-09-27', '2021-10-08', '27 сентября — 8 октября 2021', '27 September — 8 October 2021'],
    ['2022-06', undefined, 'июнь 2022', 'June 2022'],
    [
      '2017-12-25',
      '2018-02-12',
      '25 декабря 2017 — 12 февраля 2018',
      '25 December 2017 — 12 February 2018',
    ],
    ['2021', '2021-08', '2021 — август 2021', '2021 — August 2021'],
  ])('%s — %s', (start, end, ru, en) => {
    expect(formatPeriod({ start, end }, 'ru')).toBe(ru)
    expect(formatPeriod({ start, end }, 'en')).toBe(en)
  })
  it('локальный день без пересчёта по UTC', () =>
    expect(localDay(new Date(2024, 0, 1, 0, 5))).toBe('2024-01-01'))
})
describe('Порядок и сворачивание', () => {
  it('сначала текущие, затем по концу и началу, без дат в конце', () => {
    const a = [
      {},
      { start: '2020', end: '2022' },
      { start: '2022' },
      { start: '2010', end: 'present' },
    ]
    expect([...a].sort(recentFirst)).toEqual([a[3], a[2], a[1], a[0]])
  })
  it('период позиции охватывает все видимые запуски', () => {
    const courses = [
      { runs: [{ start: '2023', end: '2024' }, { start: '2020' }] },
      { runs: [{ start: '2021', end: 'present' }] },
      { hidden: true, runs: [{ start: '1990' }] },
    ]
    expect(positionPeriod({}, courses)).toMatchObject({ start: '2020', end: 'present' })
    expect(positionPeriod({ start: '2019', end: '2025' }, courses)).toMatchObject({
      start: '2019',
      end: '2025',
    })
  })
  it.each([
    [{ start: '2020-03-01' }, '2024-03-01', 4, false],
    [{ start: '2020-03-01' }, '2024-03-02', 4, true],
    [{ start: '2020', end: '2021' }, '2025-12-31', 4, false],
    [{ start: '2021' }, '2026-01-01', 4, true],
    [{ start: '2020-02' }, '2024-02-29', 4, false],
    [{ start: '2020-02' }, '2024-03-01', 4, true],
    [{ start: '2022-06' }, '2024-06-30', 2, false],
    [{ start: '2022-06' }, '2024-07-01', 2, true],
    [{ start: '2011', end: 'present' }, '2026-01-01', 4, false],
    [{ start: '2011', pinned: true }, '2026-01-01', 4, false],
    [{}, '2026-01-01', 4, true],
  ] as const)('порог для %j на %s', (period, today, years, result) =>
    expect(isEarlier(period, today, years)).toBe(result),
  )
  it('выбор по любому тегу позиции или курса, без скрытых', () => {
    const p = { tags: ['stats'] },
      courses = [{ tags: ['teaching'] }, { hidden: true, tags: ['hidden'] }]
    expect(matchesTags(p, [], courses)).toBe(true)
    expect(matchesTags(p, ['stats'], courses)).toBe(true)
    expect(matchesTags(p, ['other', 'teaching'], courses)).toBe(true)
    expect(matchesTags(p, ['hidden'], courses)).toBe(false)
    expect(visible({ hidden: true })).toBe(false)
  })
  it('публикации в работе идут первыми', () => {
    const a = [
      { status: 'published', year: 2025 },
      { status: 'submitted', year: 2022 },
      { status: 'in-press', year: 2023 },
    ]
    expect([...a].sort(publicationsFirst)).toEqual([a[2], a[1], a[0]])
  })
  it('подсвечивает только фамилию или точную подпись', () => {
    const p = { authorName: 'Ангельгардт', authorAliases: ['Angelgardt A.'] }
    expect(authorHighlight('Ангельгардт А. Н.', p)).toBe('Ангельгардт')
    expect(authorHighlight('Angelgardt A.', p)).toBe('Angelgardt A.')
    expect(authorHighlight('Angelgardt A. B.', p)).toBe('')
    expect(authorHighlight('Ангельгардтова И.', p)).toBe('')
  })
})
