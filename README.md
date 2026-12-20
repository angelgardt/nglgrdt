# nglgrdt

CV-сайт Антона Ангельгардта. Статический сайт на [Astro](https://astro.build), публикуется на <https://angelgardt.github.io/nglgrdt/>.

В итерации 2 добавлены темы и общий макет. Пока основные страницы в разработке, доступны заглушки на двух языках и [просмотр видимых данных](https://angelgardt.github.io/nglgrdt/ru/data/). Перед продолжением прочитайте [статус проекта](docs/status.md).

## Быстрый старт

Нужен Node.js 24 (версия записана в `.nvmrc`).

```bash
git clone git@github.com:angelgardt/nglgrdt.git
cd nglgrdt
nvm use
npm ci
npm run dev
```

После `nvm use` проверьте версию через `node -v` (ожидается `v24.x.x`). Если Node.js 24 ещё нет, выполните `nvm install` в корне проекта. В новом терминале повторите `nvm use`.

Главная доступна по адресу <http://localhost:4321/nglgrdt/>. Для сверки CV откройте <http://localhost:4321/nglgrdt/ru/data/>. В режиме разработки там видны также скрытые записи, контакты и заметки.

## Витрина компонентов

После `npm run dev` откройте [витрину](http://localhost:4321/nglgrdt/styleguide/). В сборку она не входит. В шапке кнопка с пиктограммой монитора переключает системную, светлую и тёмную темы. Для сравнения размеров и цветов измените [токены](src/styles/tokens.css).

Команда `npm run screenshots` сама запускает временный сервер, записывает восемь PNG в `screenshots/` и проверяет управление с клавиатуры, смену темы и режим без JavaScript. Нужен Google Chrome или Chromium от Playwright (`npx playwright install chromium`). Для других страниц передайте пути без префикса проекта, например `npm run screenshots -- / /ru/`. Снимки страницы данных в режиме разработки могут содержать скрытые сведения.

В pull request архив `styleguide` доступен в разделе Artifacts соответствующего запуска GitHub Actions.

## Команды

| Команда               | Что делает                                        |
| --------------------- | ------------------------------------------------- |
| `npm run dev`         | локальный сервер с автообновлением                |
| `npm run check`       | проверка типов и данных                           |
| `npm test`            | unit-тесты                                        |
| `npm run build`       | сборка в папку `dist/`                            |
| `npm run preview`     | просмотр собранного сайта                         |
| `npm run format`      | форматирование кода (Prettier)                    |
| `npm run i18n:report` | какие тексты ещё не переведены на английский      |
| `npm run screenshots` | снимки витрины в двух темах и проверка интерфейса |
| `npm run schemas`     | обновить подсказки редактора для файлов данных    |

Перед коммитом: `npm run check && npm test && npm run build`.

## Публикация

Push в ветку `master` запускает GitHub Actions: проверка, тесты, сборка и публикация на GitHub Pages. В pull request выполняются те же проверки, но без публикации. Работа идёт в ветках, в `master` — только через pull request.

## Документы

- [docs/spec.md](docs/spec.md) — ТЗ и план итераций
- [docs/content.md](docs/content.md) — файлы данных и их поля
- [docs/decisions.md](docs/decisions.md) — журнал решений
- [migration/REPORT.md](migration/REPORT.md) — отчёт миграции со старого сайта
- [AGENTS.md](AGENTS.md) — общие правила работы в проекте. Claude Code подключает их через [CLAUDE.md](CLAUDE.md)

Остальная документация появится в итерации 4.
