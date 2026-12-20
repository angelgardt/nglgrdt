# Issues для GitHub Project

Oct 30, 2026 · @Anton

Здесь 38 issues в шести milestones, по одному на каждую итерацию ТЗ и ещё один на работу после релиза. Тексты issues — на английском, готовы к копированию.

## Как переносить

**Порядок:** сначала метки, потом milestones, потом issues сверху вниз, в конце — добавить их в Project.

**Названия с ID.** У каждого issue есть ID вида `I1.3` (майлстоун 1, задача 3). Оставляйте его в начале заголовка: так строки `Depends on: I0.2` остаются понятными без перенумерации. Если захотите настоящие ссылки, после создания замените ID на `#номер`.

**Тело issue** — в сером блоке под заголовком, копируется как есть. Milestone, метки и зависимости указаны строкой над ним.

### Метки

| Метка | Цвет | Значение |
| --- | --- | --- |
| `claude-code` | #1F4E8C | Делает Claude Code |
| `owner` | #D97706 | Делаете вы: решение, контент, проверка, настройка GitHub |
| `setup` | #6B6B6B | Каркас проекта и инструменты |
| `data` | #0E7490 | Схемы, YAML, миграция |
| `design` | #7C3AED | Токены, темы, компоненты |
| `pages` | #15803D | Страницы и правила отображения |
| `i18n` | #BE185D | Языки и переводы |
| `quality` | #B91C1C | Скорость, доступность, SEO, тесты |
| `docs` | #A16207 | Документация |
| `deploy` | #374151 | Публикация и перенаправление |
| `backlog` | #9CA3AF | Идея на потом, без срока |

### Milestones

| Milestone | Описание (для поля Description) | Issues |
| --- | --- | --- |
| M0 · Setup & empty deploy | Astro scaffold replaces Vue; commit to main publishes a placeholder page. Spec §11, iteration 0 | 5 |
| M1 · Data model & migration | All content of the old CV lives in schema-validated YAML. Spec §5, §11 iteration 1 | 9 |
| M2 · Design system & layout | Tokens, themes, layout and core components, reviewed via /styleguide. Spec §7, §11 iteration 2 | 5 |
| M3 · Pages & display rules | All pages and display rules; English card at /. Spec §4, §6, §11 iteration 3 | 7 |
| M4 · Quality, docs & release | Non-functional requirements, owner docs, root redirect, release v1. Spec §8–10, §11 iteration 4 | 8 |
| M5 · Post-release | Admin, full English version, backlog ideas | 4 |

### Project

- Поле **Status**: Todo → In progress → In review → Done.
- Представления: доска по Status с фильтром на текущий milestone и таблица с группировкой по milestone.
- Фильтр `label:owner` показывает ваши задачи. Их полезно просматривать перед каждой итерацией: они блокируют Claude Code.

### Связь с ТЗ и Claude Code

- По ТЗ одна итерация — один pull request. Значит, один PR закрывает все issues с меткой `claude-code` своего milestone: в описании PR — строки `Closes #N`. Issues `owner` вы закрываете сами.
- Issues — это трекинг, а не замена ТЗ. Если текст issue и `docs/spec.md` расходятся, прав ТЗ. Изменилось требование — сначала правим ТЗ, потом issue.
- Чтобы Claude Code видел issues, есть два пути. Либо у него на вашем компьютере доступен `gh` (GitHub CLI), либо вы вставляете текст issues в первую команду итерации. Пример команды: «Прочитай CLAUDE.md, docs/spec.md и issues milestone M1 (`gh issue list --milestone "M1 · Data model & migration"`). Составь план и покажи мне».

## M0 · Setup & empty deploy

### I0.1 Remove Vue scaffold and keep migration sources

Milestone: M0 · Labels: `claude-code`, `setup` · Depends on: —

```markdown
## Context
The repo contains a Vue 3 + Vite prototype. The new site is built with Astro (spec §3). The only thing worth keeping from the prototype is the education data.

## Tasks
- [ ] Move `src/locales/*/about/education.json` to `migration/sources/` (keep the ru/en folder structure)
- [ ] Remove Vue, Pinia, vue-router, vue-i18n and all Vue-specific config and files
- [ ] Keep `.editorconfig`, `.gitignore` and `.gitattributes` if they still make sense

## Acceptance criteria
- [ ] No Vue, Pinia or vue-i18n files or dependencies remain
- [ ] `migration/sources/` contains both education.json files unchanged
```

### I0.2 Scaffold Astro project with TypeScript, Prettier and Vitest

Milestone: M0 · Labels: `claude-code`, `setup` · Depends on: I0.1

```markdown
## Context
Spec §3 (stack) and §4 (site, base, languages).

## Tasks
- [ ] Create an Astro 7.x project, TypeScript strict, fully static output
- [ ] `astro.config`: `site: https://angelgardt.github.io`, `base: /nglgrdt`
- [ ] Empty `src/i18n/config.ts`: English is the default site language at `/`, Russian lives under `/ru/`; data language is Russian. Keep the "English card vs full English site" switch as one setting (spec §4)
- [ ] Scripts: `dev`, `check` (astro check), `test` (Vitest), `build`, `preview`, `format` (Prettier + Astro plugin)
- [ ] Placeholder page at `/` with the owner's name
- [ ] `docs/decisions.md` with the first entries (why Astro, why plain CSS)
- [ ] Minimal `README.md` with a 5-command quick start (full docs come in M4)

## Acceptance criteria
- [ ] `npm run check`, `npm test` and `npm run build` pass locally
- [ ] Built site works under the `/nglgrdt/` base path in `npm run preview`
```

### I0.3 GitHub Actions: check, test, build and deploy to Pages

Milestone: M0 · Labels: `claude-code`, `deploy` · Depends on: I0.2

```markdown
## Context
Spec §9. Push to main must publish the site with no manual steps.

## Tasks
- [ ] Workflow on push to `main` and on manual dispatch: install → check → test → build → deploy to GitHub Pages (use the official approach from the Astro docs)
- [ ] Pull requests run check, test and build without deploying
- [ ] List in the PR description the exact repo settings the owner must change (see I0.4)

## Acceptance criteria
- [ ] A merge to `main` makes the placeholder available at https://angelgardt.github.io/nglgrdt/
- [ ] A failing test blocks deployment
```

### I0.4 Enable GitHub Pages from GitHub Actions

Milestone: M0 · Labels: `owner`, `deploy` · Depends on: I0.3

```markdown
## Context
Pages must be switched to the "GitHub Actions" source in the nglgrdt repository settings. Claude Code cannot do this.

## Tasks
- [ ] Settings → Pages → Source: GitHub Actions
- [ ] Re-run the deploy workflow if it ran before the switch

## Acceptance criteria
- [ ] https://angelgardt.github.io/nglgrdt/ shows the placeholder
```

### I0.5 Accept iteration 0

Milestone: M0 · Labels: `owner` · Depends on: I0.1–I0.4

```markdown
## Context
Spec §11, iteration 0 acceptance.

## Checklist
- [ ] check, test and build pass locally and in GitHub Actions
- [ ] Placeholder is live at https://angelgardt.github.io/nglgrdt/
- [ ] No Vue, Pinia or vue-i18n left in the repo
- [ ] Claude Code's report lists every decision it made on its own
- [ ] Merge the PR, then start M1 in a fresh Claude Code session
```

## M1 · Data model & migration

### I1.1 Content collection schemas for all data files

Milestone: M1 · Labels: `claude-code`, `data` · Depends on: I0.2

```markdown
## Context
Spec §5. All site content lives in `src/data/*.yaml`; the code only renders it.

## Tasks
- [ ] Zod schemas in `src/content.config.ts` for all 16 files from the spec table (profile, contacts, tags, positions, courses, education, extra-education, achievements, languages, skills, interests, projects, grants, conferences, publications, materials), loaded with `file()`
- [ ] Shared types: localized text `{ ru: string, en?: string }`; date `YYYY | YYYY-MM | YYYY-MM-DD`, `end` may be `present`, `end >= start`
- [ ] Unquoted YAML years and dates are coerced to canonical strings (spec §5, "dates in quotes")
- [ ] Service fields on every entry: `id` (kebab-case, unique), `tags`, `pinned`, `hidden`, `notes` with defaults
- [ ] Cross-reference checks: tags exist in `tags.yaml`, `course.position` exists, exactly one visible `primary` contact
- [ ] `en` is required for the business-card fields: `profile.name`, `profile.positioning`, `profile.location`, `focusAreas[].title`, `focusAreas[].text`. Value `TODO` is allowed until M4
- [ ] Initial `tags.yaml` with the vocabulary from spec §5

## Acceptance criteria
- [ ] A wrong date, an unknown tag and a reference to a missing position each fail the build with an error naming the file, the entry id and the field
- [ ] Unit tests cover the date type and the coercion
```

### I1.2 JSON Schemas for YAML autocompletion in VS Code

Milestone: M1 · Labels: `claude-code`, `data` · Depends on: I1.1

```markdown
## Context
Spec §3, "Editor hints". The owner edits YAML by hand until the admin exists (M5).

## Tasks
- [ ] Generate a JSON Schema per data file from the Zod schemas (built-in Astro generation if available in the installed version, otherwise a zod-to-json-schema script)
- [ ] Link each YAML file with a `# yaml-language-server: $schema=...` line
- [ ] Recommend the YAML extension in `.vscode/extensions.json`

## Acceptance criteria
- [ ] In VS Code with the YAML extension, every data file gets field autocompletion and error highlighting
```

### I1.3 Migrate Russian CV content from the old site

Milestone: M1 · Labels: `claude-code`, `data` · Depends on: I1.1

```markdown
## Context
Spec §11, iteration 1. Sources: `a/ru/angelgardt.html` and `a/ru/index.html` in angelgardt/angelgardt.github.io (branch `master`, read-only), plus `migration/sources/`.

## Tasks
- [ ] Map old sections to files as listed in the spec (experience → positions + courses, research → publications/conferences/grants, copyrights and the old index list → materials, header/footer links → contacts, photo → `src/assets/`)
- [ ] Group teaching entries into positions by "role + organization/unit"; repeated runs of the same course go to `runs`
- [ ] Contacts: only email (primary), Telegram, LinkedIn, GitHub are visible; all others, including phones, `visible: false`
- [ ] All materials get `hidden: true`
- [ ] Migration scripts (if any) live in `migration/` and are not part of the site build
- [ ] Never invent facts; never silently fix typos or discrepancies

## Acceptance criteria
- [ ] Entry counts per section match the old site (see I1.5 report)
- [ ] Build passes with the migrated data
```

### I1.4 Migrate English texts into `en` fields and add i18n report

Milestone: M1 · Labels: `claude-code`, `i18n`, `data` · Depends on: I1.3

```markdown
## Context
Spec §5 ("Required English") and §11, iteration 1. The old English CV (`a/en/angelgardt.html`) is behind the Russian one and has placeholders and typos.

## Tasks
- [ ] Copy English texts into `en` only where an entry matches the Russian one unambiguously by dates and organization
- [ ] Do not copy: unmatched entries, placeholders like `????????`, age information
- [ ] Put `TODO` into required business-card `en` fields that have no translation yet
- [ ] `npm run i18n:report`: lists text fields without `en` by file and entry id, `TODO` fields first, and prints overall coverage for visible entries

## Acceptance criteria
- [ ] `npm run i18n:report` works and its coverage figure is in the migration report
- [ ] Unmatched English entries, placeholders and typos are listed in the report, not in the data
```

### I1.5 Migration report and plain data preview pages

Milestone: M1 · Labels: `claude-code`, `data` · Depends on: I1.3, I1.4

```markdown
## Context
Spec §11, iteration 1. The owner must be able to review all data before any design work.

## Tasks
- [ ] `migration/REPORT.md` with: entry counts "old site section → count there → count in YAML" with explanations for any difference; proposed course-to-position grouping; proposed tags per entry and 5–6 `featured` candidates; all source discrepancies (e.g. master's GPA 8.44 vs 8.66: YAML keeps the old-site value and a note); typos found (as suggestions); all entries with `present`; English migration results from I1.4
- [ ] Unstyled preview pages that list every collection as plain lists, so the owner can check data in the browser

## Acceptance criteria
- [ ] Every number in the report can be checked against the preview pages
- [ ] Nothing in the data is absent from the sources
```

### I1.6 Review migration report and accept iteration 1

Milestone: M1 · Labels: `owner`, `data` · Depends on: I1.5

```markdown
## Context
The most important owner task of the project: whatever is missed here ends up on the site.

## Checklist
- [ ] Approve or fix the course-to-position grouping
- [ ] Approve tags and the `featured` list (spec §13, question 6)
- [ ] Accept or reject each typo suggestion
- [ ] Check every `present` entry and set real end dates where needed
- [ ] Approve the tag vocabulary in `tags.yaml`
- [ ] VS Code autocompletion works in YAML files
- [ ] Merge the PR; M2 starts only after this issue is closed
```

### I1.7 Resolve master's GPA discrepancy

Milestone: M1 · Labels: `owner`, `data` · Depends on: I1.3

```markdown
## Context
Old site says 8.44, the Vue prototype says 8.66 (master's, HSE, 2021–2023).

## Tasks
- [ ] Check the diploma supplement
- [ ] Fix the value in `src/data/education.yaml` and remove the note
```

### I1.8 Add entries for 2024–2026

Milestone: M1 · Labels: `owner`, `data` · Depends on: I1.2

```markdown
## Context
The old CV ends in mid-2024. Current positions and courses are missing.

## Tasks
- [ ] Add positions, courses, education, extra education, achievements, projects and publications for 2024–2026
- [ ] Add or update 3–4 projects and 3–4 publications (spec §13)
- [ ] Update Telegram, LinkedIn and GitHub links if they changed
- [ ] Build passes after the edits
```

### I1.9 Decide open questions from spec §13

Milestone: M1 · Labels: `owner` · Depends on: —

```markdown
## Context
Each question has a default that Claude Code uses until answered. Answers go into `docs/spec.md` and `docs/decisions.md`.

## Checklist
- [ ] 1. Collapse threshold for extra education, achievements and conferences (default 4 years)
- [ ] 2. Order of experience subsections (default: teaching, research, academic, management, other)
- [ ] 3. Name in header and h1 (default: «Антон Ангельгардт» / «Anton Angelgardt»)
- [ ] 4. Positioning line on the home page (see I3.6)
- [ ] 5. Focus areas on the home page
- [ ] 6. Tags and featured entries (see I1.6)
- [ ] 7. Email address for the "Contact me" button (default: the one from the old site)
```

## M2 · Design system & layout

### I2.1 Design tokens, Montserrat and light/dark themes

Milestone: M2 · Labels: `claude-code`, `design` · Depends on: I1.6

```markdown
## Context
Spec §7. "Quiet minimalism": typography, thin lines and one blue accent only.

## Tasks
- [ ] `src/styles/tokens.css` with every value from the spec §7 table: font weights 400/500/600, sizes 16/14 px body/meta, h1 40→48 px, h2 24 px, h3 18 px, line-height 1.6, spacing scale, widths 680/1080 px, breakpoints 768/1024 px, radii 12/8 px, colors for both themes
- [ ] Self-hosted Montserrat, cyrillic + latin subsets only, woff2
- [ ] Theme: system by default; header toggle cycles system → light → dark; choice stored in localStorage inside try/catch; applied by an inline script in `<head>` before first paint
- [ ] `prefers-reduced-motion` disables all transitions

## Acceptance criteria
- [ ] Reloading with the dark theme shows no flash of the light theme
- [ ] No color or font size outside tokens in component styles (code search)
- [ ] All text/background pairs pass WCAG AA in both themes
```

### I2.2 Base layout: header, mobile menu, footer, 404

Milestone: M2 · Labels: `claude-code`, `design`, `i18n` · Depends on: I2.1

```markdown
## Context
Spec §4 (header, footer, languages and routes).

## Tasks
- [ ] Header: name on the left; menu, visible contact icons, EN/RU language switcher and theme toggle on the right; active menu item in accent color
- [ ] Below 768 px: menu and contacts go into a dropdown behind a button; theme toggle stays in the header
- [ ] Menu is built from pages that exist (pages without visible entries are not linked)
- [ ] Footer: "© 2020–current year, name" and a link to the source code
- [ ] Single bilingual 404 page with links to both home pages
- [ ] One helper for internal links that respects `base` and language
- [ ] Correct `<html lang>` on every page

## Acceptance criteria
- [ ] Header and menu work with keyboard only, focus is visible
- [ ] No horizontal scroll from 360 to 1920 px
```

### I2.3 Core components

Milestone: M2 · Labels: `claude-code`, `design` · Depends on: I2.1

```markdown
## Context
Spec §6–7. Components are rendered from real migrated data.

## Tasks
- [ ] CV entry: dates in a 160 px left column on desktop, above the entry on mobile; 1 px separator
- [ ] "Earlier — N" block on `<details>/<summary>`
- [ ] Position block with nested courses and runs
- [ ] Education entry with thesis info in a closed `<details>`
- [ ] Tag pill (outline, full radius) and filter chip with `aria-pressed`
- [ ] Focus-area card (1 px border, 8 px radius, 24 px padding, no shadow)
- [ ] Contact icon: monochrome SVG with `currentColor` and `aria-label`
- [ ] Primary button ("Написать" / "Contact me")

## Acceptance criteria
- [ ] No shadows, gradients, illustrations, emoji or colored icons (spec §12)
```

### I2.4 Dev-only styleguide and screenshot script

Milestone: M2 · Labels: `claude-code`, `design`, `quality` · Depends on: I2.2, I2.3

```markdown
## Context
Spec §4 (`/styleguide/`) and §8 (screenshots). The owner reviews design through screenshots, not code.

## Tasks
- [ ] `/styleguide/` shows all tokens and components on real data in both themes; exists only in `npm run dev`, not in the build
- [ ] `npm run screenshots`: Playwright script that captures given pages at 360, 768, 1280 and 1920 px in light and dark themes into a git-ignored folder

## Acceptance criteria
- [ ] `/styleguide/` is absent from the production build
- [ ] Screenshot set of the styleguide is attached to the PR
```

### I2.5 Review design and accept iteration 2

Milestone: M2 · Labels: `owner`, `design` · Depends on: I2.4

```markdown
## Context
Spec §11, iteration 2 acceptance. Design values in spec §7 are a first draft; this is the moment to adjust them.

## Checklist
- [ ] Look through the 8 styleguide screenshots
- [ ] Write down token changes (sizes, colors, spacing) and ask Claude Code to apply them in tokens only
- [ ] Theme switch: no flash on reload
- [ ] Keyboard: everything reachable, focus visible
- [ ] Update spec §7 if values changed, then merge the PR
```

## M3 · Pages & display rules

### I3.1 Display rules library with unit tests

Milestone: M3 · Labels: `claude-code`, `pages`, `quality` · Depends on: I2.5

```markdown
## Context
Spec §6. Pure functions in `src/lib/`, shared by the build and the browser script. Write tests first, from the tables in the spec.

## Tasks
- [ ] Sorting: reverse chronological by `end` (`present` first), ties by `start`; courses by latest run; publications by year with `in-press`/`submitted` first
- [ ] End-date semantics: `YYYY` = Dec 31, `YYYY-MM` = last day of month, no `end` = `start`
- [ ] Collapsing: positions after 4 years, courses after 2 years (by latest run), extra education/achievements/conferences after 4 years; `present` and `pinned` never collapse; `hidden` never shown
- [ ] Date formatting for `ru` and `en`: every row of both tables in spec §6 is a test case
- [ ] Tag filter: OR across selected tags; a position matches if it or any of its courses match

## Acceptance criteria
- [ ] Edge cases tested with a fixed "today": exactly 4 years (not collapsed), 4 years + 1 day (collapsed), `present`, `pinned`, year-only and month-only dates
- [ ] `npm test` passes
```

### I3.2 Russian home page `/ru/`

Milestone: M3 · Labels: `claude-code`, `pages` · Depends on: I3.1

```markdown
## Context
Spec §4, "Home page". Key scenario: in 30 seconds a visitor understands the owner is a strong specialist with broad expertise and emails him.

## Tasks
- [ ] First screen: photo (rectangle, 12 px radius), name as h1, positioning (1–2 lines), "Написать" button (mailto of the primary contact), visible contact icons
- [ ] Focus areas: 3–4 cards from `profile.focusAreas`, each linking to `/ru/cv/?tags=<tag>`
- [ ] Short path: up to 6 `featured` entries from positions and education, link to the full CV

## Acceptance criteria
- [ ] Layout matches spec §7 on 360 and 1280 px (screenshots in PR)
```

### I3.3 Russian CV page `/ru/cv/` with collapsing and filter

Milestone: M3 · Labels: `claude-code`, `pages` · Depends on: I3.1

```markdown
## Context
Spec §4 (section order) and §6 (rules).

## Tasks
- [ ] Sections: experience (subsections by `kind` in the configured order), education, extra education (3 subsections), achievements, languages, skills, interests; anchor table of contents on top
- [ ] Collapsed entries at the end of each section in "Ранее — N"; HTML built for the build date, a script recalculates for today on load
- [ ] Tag filter: chips only for tags with visible entries plus "Все"; state in `?tags=a,b`; applies to experience, extra education, achievements and to "Ранее" blocks; empty sections hide together with their TOC item
- [ ] Without JS: no chips, all entries visible, collapsing as of build date

## Acceptance criteria
- [ ] `/ru/cv/?tags=teaching` opens with the filter applied
- [ ] With JS disabled, all CV text is visible
- [ ] Counters N update when filtering
```

### I3.4 Russian research, publications and materials pages

Milestone: M3 · Labels: `claude-code`, `pages` · Depends on: I3.1

```markdown
## Context
Spec §4 (routes table) and §6 (publications format).

## Tasks
- [ ] `/ru/research/`: projects, grants, conferences; empty subsections not rendered
- [ ] `/ru/publications/`: "Authors. Title // Venue. Year. № N. С. X–Y."; owner's surname in bold; "в печати" for `in-press`; DOI or URL as a link on the title
- [ ] `/ru/materials/`
- [ ] A page with no visible entries is not generated and not in the menu

## Acceptance criteria
- [ ] Un-hiding one material makes "Материалы" appear in the menu; hiding it again removes the page
```

### I3.5 English business card at `/` and language switching

Milestone: M3 · Labels: `claude-code`, `pages`, `i18n` · Depends on: I3.2

```markdown
## Context
Spec §4, "Languages and routes". Full English pages come after release (I5.3).

## Tasks
- [ ] `/`: photo, name, positioning and focus-area cards in English (no "to CV" links), visible contacts, "Contact me" button, prominent "Full CV (in Russian)" link to `/ru/cv/`; header without menu, only name, language switcher and theme toggle
- [ ] Language switcher: same page in the other language, or the other language's home if that page doesn't exist
- [ ] `hreflang` links between language versions of the same page
- [ ] No automatic redirect by browser language

## Acceptance criteria
- [ ] `/` shows the English card; "Full CV (in Russian)" opens `/ru/cv/`
- [ ] The switcher leads to the right page on every page
```

### I3.6 Write positioning and focus-area texts (RU + EN)

Milestone: M3 · Labels: `owner`, `i18n` · Depends on: I1.6

```markdown
## Context
Spec §13, questions 4–5. These texts are the first thing every visitor reads, and the English card needs them before release.

## Tasks
- [ ] Positioning line in Russian and English (`profile.positioning`)
- [ ] City in English (`profile.location.en`)
- [ ] 3–4 focus-area cards: title and 1–2 sentences, both languages
- [ ] No `TODO` left in these fields
```

### I3.7 Accept iteration 3

Milestone: M3 · Labels: `owner` · Depends on: I3.1–I3.6

```markdown
## Context
Spec §11, iteration 3 acceptance.

## Checklist
- [ ] Screenshots of all pages at 4 widths in both themes are in the PR
- [ ] Filter link from a home-page card opens a filtered CV
- [ ] With JS disabled, the CV is fully readable
- [ ] English card and language switcher behave as described in spec §4
- [ ] Collapsing looks right on real data (spot-check 3 old and 3 recent entries)
- [ ] Merge the PR
```

## M4 · Quality, docs & release

### I4.1 Performance and page weight

Milestone: M4 · Labels: `claude-code`, `quality` · Depends on: I3.7

```markdown
## Context
Spec §8.

## Tasks
- [ ] Lighthouse (mobile) ≥ 95 in all four categories on every page, measured on `npm run preview`
- [ ] Home page incl. fonts and photo ≤ 500 KB; photo in AVIF/WebP via `astro:assets`
- [ ] Only the needed Montserrat weights and subsets are loaded

## Acceptance criteria
- [ ] Lighthouse reports for every page attached to the PR
```

### I4.2 Accessibility and no-JS pass

Milestone: M4 · Labels: `claude-code`, `quality` · Depends on: I3.7

```markdown
## Context
Spec §8.

## Tasks
- [ ] WCAG AA contrast in both themes
- [ ] Heading levels without gaps on every page
- [ ] Everything reachable by keyboard, focus visible, filter chips use `aria-pressed`
- [ ] With JS disabled: all text visible, links work, theme follows the system

## Acceptance criteria
- [ ] Lighthouse Accessibility ≥ 95; manual Tab walk-through described in the PR
```

### I4.3 SEO, link previews and privacy

Milestone: M4 · Labels: `claude-code`, `quality` · Depends on: I3.7

```markdown
## Context
Spec §8 and §12 (items 7–8).

## Tasks
- [ ] Every page: `<title>`, `description`, canonical URL, Open Graph tags with an image (owner's photo with name)
- [ ] `sitemap.xml` and `robots.txt`
- [ ] No requests to third-party domains: no external fonts, scripts, counters or cookies
- [ ] Contacts with `visible: false` (phones etc.) do not appear anywhere in the built HTML

## Acceptance criteria
- [ ] A link pasted into Telegram shows a proper preview
- [ ] `grep` over `dist/` finds no hidden contact values
- [ ] Network tab: all requests go to angelgardt.github.io
```

### I4.4 Block TODO translations in the main build

Milestone: M4 · Labels: `claude-code`, `i18n` · Depends on: I3.6

```markdown
## Context
Spec §11, iteration 4. Required business-card `en` fields may hold `TODO` during development, never on the live site.

## Tasks
- [ ] The build for `main` fails if any required business-card `en` field equals `TODO`, with a message naming the field
- [ ] Local and PR builds only warn

## Acceptance criteria
- [ ] Setting one field to `TODO` fails the deploy workflow on `main`
```

### I4.5 Owner documentation

Milestone: M4 · Labels: `claude-code`, `docs` · Depends on: I3.7

```markdown
## Context
Spec §10. The owner has not used Astro before and must maintain the site alone. Docs in Russian, examples from real project files.

## Tasks
- [ ] `README.md`: what the project is, quick start, links to docs
- [ ] `docs/content.md`: add/edit/hide/pin entries; every field of every data file with examples; tags and collapsing rules; what to do when the build fails because of data
- [ ] `docs/development.md`: install, run, build, test; folder map; Astro explained via Vue and Quarto analogies
- [ ] `docs/design.md`: tokens, how to change a color/font/spacing, where the styleguide is
- [ ] `docs/deploy.md`: how deployment works, reading GitHub Actions logs, fixing a failed deploy
- [ ] `docs/i18n.md`: translating entries, reading `i18n:report`, switching on the full English site, adding another language
- [ ] `docs/decisions.md` is up to date
- [ ] Short Russian comments in `src/lib/` and the schemas

## Acceptance criteria
- [ ] See I4.7
```

### I4.6 Root redirect for angelgardt.github.io

Milestone: M4 · Labels: `claude-code`, `deploy` · Depends on: I0.3

```markdown
## Context
Spec §9. Claude Code only prepares the file; the old repo is read-only for it.

## Tasks
- [ ] `deploy/root-redirect/index.html`: meta refresh and canonical to https://angelgardt.github.io/nglgrdt/, plus a visible link
- [ ] `deploy/root-redirect/README.md`: where to put the file and how to check it

## Acceptance criteria
- [ ] Opening the file locally redirects to the new site
```

### I4.7 Documentation test and accept iteration 4

Milestone: M4 · Labels: `owner`, `docs` · Depends on: I4.1–I4.6

```markdown
## Context
Spec §11, iteration 4 acceptance. Do this without asking Claude Code for help — that is the test.

## Checklist
- [ ] Following `docs/content.md`, add a new course and see it on the site
- [ ] Following `docs/design.md`, change the accent color and change it back
- [ ] Following `docs/deploy.md`, publish the change
- [ ] Every place where the docs were unclear → a comment in the PR for Claude Code to fix
- [ ] All rows of spec §8 are met, Lighthouse reports attached
- [ ] Merge the PR — this is release v1
```

### I4.8 Switch the old root to the new site

Milestone: M4 · Labels: `owner`, `deploy` · Depends on: I4.6, I4.7

```markdown
## Context
Spec §9. Course material folders and pages under `a/` stay untouched.

## Tasks
- [ ] Replace `index.html` in angelgardt/angelgardt.github.io with `deploy/root-redirect/index.html`
- [ ] https://angelgardt.github.io/ opens the new site
- [ ] Old course URLs still work, e.g. https://angelgardt.github.io/SFDA2022/book/
```

## M5 · Post-release

### I5.1 Local admin for YAML editing (needs a separate spec)

Milestone: M5 · Labels: `claude-code`, `data` · Depends on: I4.7

```markdown
## Context
Spec §2 and §11, "After release". Agreed approach: a dev-only `/admin/` page with forms generated from the same Zod schemas; saves YAML to disk; the owner then commits and pushes. Not part of the production build.

## Tasks
- [ ] Owner and Claude write a separate spec for the admin (same process as for v1)
- [ ] Split this issue into implementation issues from that spec

## Acceptance criteria
- [ ] Spec for the admin is approved and stored as `docs/spec-admin.md`
```

### I5.2 Translate remaining entries to English

Milestone: M5 · Labels: `owner`, `i18n` · Depends on: I4.7

```markdown
## Context
Spec §4 and §13. Work from the list printed by `npm run i18n:report`.

## Tasks
- [ ] Fill every missing `en` field of visible entries
- [ ] `npm run i18n:report` shows 100%
```

### I5.3 Switch from English card to full English site

Milestone: M5 · Labels: `claude-code`, `i18n`, `pages` · Depends on: I5.2

```markdown
## Context
Spec §4 and §11, "After release: full English version". Should be a settings change in `src/i18n/config.ts`, not a template rewrite.

## Tasks
- [ ] Turn on full English pages without prefix: `/`, `/cv/`, `/research/`, `/publications/`, `/materials/`
- [ ] Header menu appears on English pages; language switcher and `hreflang` link every page pair
- [ ] English date format everywhere; screenshots of all English pages

## Acceptance criteria
- [ ] No Russian text on English pages
- [ ] Lighthouse ≥ 95 on English pages
```

### I5.4 Backlog: ideas parked in spec §2

Milestone: M5 · Labels: `backlog` · Depends on: —

```markdown
## Context
Ideas agreed to be out of v1. The data model already supports the first one (tags and flags on every entry). Turn an item into its own issue when it becomes a priority.

## Ideas
- [ ] Tailored resume builder: pick tags and entries → print-ready page / PDF (public or dev-only — decide later)
- [ ] Visit statistics (none in v1; options discussed: GoatCounter without cookies, Yandex Metrica)
- [ ] Numbers on the home page ("N years of teaching") — decide whether they fit the tone
- [ ] "Current projects" block on the home page, antfu.me-style
- [ ] Review of old course-material folders in angelgardt.github.io (separate owner project)
```
