# B&T Art Studio — сайт-портфолио арт-мастерской

Одностраничный лендинг-портфолио мастерской **B&T Art Studio**: светильники, живопись, стены под камень и подвазонники. На сайте только сами работы (название, жанр, материалы, размеры, составляющие, паспорт описания), видео, ссылки на соцсети и контакты — без цен, стоимости, покупок, заказов, скидок и услуг.

**Прод:** https://bt-art-studio.vercel.app (Vercel-проект `andy-s-projects26/bt-art-studio`, подключён к GitHub — push в `main` запускает автодеплой).

> **Важно:** контакты и площадки настоящие: WhatsApp/телефон `+381 62 863 3487`, почта `bt.art.studio1@gmail.com`, Telegram-бот [@bt_art_studio_bot](https://t.me/bt_art_studio_bot), YouTube, TikTok, Instagram. Карточки в секции «Видео» пока демонстрационные (постеры и подписи — заглушки, ссылки ведут на реальные каналы). В футере выводится дисклеймер `dict.footer.demoNotice` («Демо: видео — заглушки.»), переведённый на все 6 языков.

## Стек

- **Next.js 16.2.6** (App Router, статическая генерация всех 6 локалей) + **React 19.2.4** + **TypeScript**
- **Tailwind CSS v4** (тема в `src/app/globals.css` через `@theme`)
- **GSAP 3.15** + ScrollTrigger + `@gsap/react`, **Lenis** для плавного скролла
- **lucide-react**, `clsx`, `tailwind-merge`
- Шрифты `next/font/google`: Cormorant Garamond (display), Manrope (текст), Oswald (подписи)
- `sharp` (dev) — подготовка WebP-изображений, обложек категорий и OG-обложки

## Запуск

Требуется Node.js 20.9+ (проверено на Node 24).

```bash
npm install
npm run dev        # http://localhost:3000 → редирект на /ru
npm run build      # production-сборка (SSG для /ru /en /sr /fr /uk /de)
npm run start      # запуск production-сборки
npm run lint       # ESLint
npm run typecheck  # проверка типов (tsc --noEmit)
```

> **Windows и символ `&` в пути.** Локальная папка проекта — `F:\Dev\Projects\B&T studio Art`. Символ `&` в пути ломает стандартные `.cmd`-обёртки npm (`SET dp0=%~dp0`), поэтому после `npm install` / `npm ci` автоматически запускается `postinstall` → `scripts/fix-bin-shims.mjs`, который добавляет кавычки в обёртки `node_modules/.bin/*.cmd`. На Linux/macOS и на Vercel скрипт ничего не делает.

Переменная окружения (необязательно):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example   # используется в metadataBase, canonical, hreflang и OG
```

Если переменная не задана, подставляется `https://bt-art-studio.example`.

## Языки

Поддерживаются 6 языков: `ru`, `en`, `sr` (латиница), `fr`, `uk`, `de`. Название бренда на всех языках — **B&T Art Studio**, подзаголовок (`brand.tagline`) и все тексты переведены.

- Маршруты: `/[locale]` (`/ru`, `/en`, `/sr`, `/fr`, `/uk`, `/de`). Корень `/` редиректит на `/ru` (`src/app/(root)/page.tsx`).
- `generateStaticParams` + `dynamicParams = false` — все локали генерируются статически.
- Переключение языка — обычные ссылки `/<locale>` (в шапке, мобильном меню и футере).
- Словари: `src/i18n/ru.ts`, `en.ts`, `sr.ts`, `fr.ts`, `uk.ts`, `de.ts`; контракт типов — `src/i18n/types.ts`. Если добавляете новое поле, добавьте его во все 6 словарей — TypeScript подскажет.
- SEO-метаданные, `hreflang`/`alternates`, Open Graph и Twitter-карточка собираются в `src/app/[locale]/layout.tsx` из словаря и `NEXT_PUBLIC_SITE_URL`.

## Структура проекта

```
src/
  app/
    (root)/layout.tsx, page.tsx     # редирект / → /ru
    [locale]/layout.tsx             # root-layout локали: метаданные, шрифты, OG, hreflang
    [locale]/page.tsx               # сборка секций страницы
    global-not-found.tsx            # брендированная 404 (experimental.globalNotFound)
    globals.css                     # тема, токены, утилиты, анимации, reduced-motion
    icon.svg                        # favicon
  components/
    Header.tsx                      # фиксированная шапка, меню, LanguageSwitch
    Hero.tsx                        # первый экран (заголовок, CTA, постер, штамп)
    Ticker.tsx                      # наклонная бегущая строка
    Manifest.tsx                    # манифест «О мастерской»
    Directions.tsx                  # 4 направления: pin-лента на десктопе, свайп на мобильном
    Gallery.tsx                     # экспозиция: фильтры, 12-колоночная сетка, слушатель works:filter
    ArtworkModal.tsx                # модалка работы: галерея фото (миниатюры, стрелки, ←/→, счётчик) + паспорт из 4 блоков
    WorkBreakdown.tsx               # разбор панно «Эмоция»: hotspot-точки, sticky-панель, tilt
    Fragments.tsx                   # «Фрагменты» — две бегущие ленты работ крупным планом
    VideoChannels.tsx               # YouTube и TikTok карточки
    Contact.tsx                     # контакты и соцсети
    Footer.tsx                      # футер, демо-дисклеймер, крупный словесный знак
    Logo.tsx, RotatingStamp.tsx, SmoothScroll.tsx, I18nProvider.tsx, icons.tsx
  data/
    works.ts                        # 12 работ: id, категория, год, images[] (первое — обложка), hotspots, fragmentRows
    site.ts                         # контакты, соцсети, видео, навигация (всё — заглушки)
  i18n/                             # словари и типы
  lib/
    gsap.ts                         # регистрация плагинов GSAP
    scroll.ts                       # Lenis, scrollToId, lockScroll/unlockScroll
    utils.ts                        # cn()
    utm.ts                          # UTM-разметка внешних ссылок (withUtm)
public/
  works/<work-id>/*.webp            # 37 WebP-изображений 12 работ (q82, max 1600 px, метаданные удалены)
  og.jpg                            # OG-обложка 1200×630
scripts/
  fix-bin-shims.mjs                 # postinstall: чинит .cmd-обёртки npm при `&` в пути (Windows)
```

### Секции страницы (по порядку)

`top` (Hero) → Ticker → `manifest` → `directions` → `gallery` → `breakdown` → Fragments → `video` → `contact` → Footer.

## Работы и изображения

В экспозиции 12 работ, сгруппированных по 4 направлениям (`light`, `painting`, `walls`, `planters`). Каждая работа — папка `public/works/<work-id>/` со своими WebP-файлами; первое изображение в `images[]` считается обложкой (карточка в сетке и превью).

| № | id | Название (ru) | Категория | Фото |
| --- | --- | --- | --- | --- |
| 01 | `cellulose-pendant` | Светильник с целлюлозным плафоном | `light` | 5 |
| 02 | `emotion` | Эмоция | `painting` | 2 |
| 03 | `stone-relief` | Скальный рельеф | `walls` | 5 |
| 04 | `planter-slab` | Пласт | `planters` | 1 |
| 05 | `botanical-triptych` | Ботанический триптих | `painting` | 10 |
| 06 | `planter-boulder` | Глыба | `planters` | 1 |
| 07 | `bottom-of-the-universe` | На дне вселенной | `painting` | 6 |
| 08 | `planter-monolith` | Монолит | `planters` | 1 |
| 09 | `comet` | Комета | `painting` | 1 |
| 10 | `planter-bowl` | Чаша | `planters` | 1 |
| 11 | `planter-wave` | Волна | `planters` | 1 |
| 12 | `milky-drift` | Млечность | `painting` | 3 |

Все изображения — WebP качества 82, длинная сторона до 1600 px, без EXIF/метаданных (суммарно ~6,0 МБ вместо ~12,2 МБ исходников). Обложки направлений — те же файлы, кадрируемые в портретные карточки 4:5.

**Исходники и описания.** Папка `reference/` (оригиналы фото и txt-описания) в `.gitignore` и не попадает ни в git, ни в сборку — публикуются только оптимизированные файлы из `public/works/`. При замене работ кладите новые изображения сразу в `public/works/<work-id>/` в WebP и обновляйте `images[]` в `src/data/works.ts`.

### Паспорт работы

У каждой работы в модалке — «паспорт» из **четырёх одинаковых по смыслу блоков** (заголовки внутри локали совпадают у всех работ, задаются общими `passportTitles`):

1. Концепция и характер
2. Материалы и техника
3. Размеры и особенности
4. Уход и нюансы

В словарях это массив `passport: PassportSection[]` из 4 элементов, собираемый локальным хелпером `passport([...])`. Плюс краткие поля `kind`, `title`, `genre`, `size`, `materials`, `components`, `alt`.

### Подвазонники

Все 5 подвазонников (`planter-*`) выполнены по одной технологии: пенопласт + армирующая сетка + клей для плитки, декоративная фактура под искусственный камень (та же технология, что у стен `stone-relief`, но в малом масштабе). Размеры не фиксированы.

## Как менять контент

- **Работы.** `src/data/works.ts`: `worksBase` (id, номер, категория, год, `images[]` с шириной/высотой), `workIds`, `categoriesBase` (обложки направлений 4:5), `breakdownBase` (работа и координаты hotspot-точек в процентах), `fragmentRows` (сетка «Фрагментов»: `[workId, imageIndex]`). Тексты работ и паспорта — `dict.works[workId]` во всех 6 словарях.
- **Локализация новых работ.** Добавьте работу в `workIds`/`worksBase`, затем переведите блок в каждый `src/i18n/<locale>.ts` (TypeScript подскажет недостающие ключи).
- **Контакты и ссылки.** `src/data/site.ts`: `contactChannels` (Telegram-бот, WhatsApp, e-mail), `socialLinks` (YouTube, TikTok, Instagram, Telegram-бот), `videoItems` (постеры и ссылки роликов), `navItems`. Все ссылки настоящие: `t.me/bt_art_studio_bot`, `youtube.com/channel/UCxqza1ZvRQQ3z7x1vw00bhQ`, `tiktok.com/@bt_art_studio`, `instagram.com/bt.art.studio1`.
- **Тексты и заголовки.** `src/i18n/<locale>.ts`. В `manifest.statement` акцентные слова выделяются `*звёздочками*`.
- **Бренд.** Если меняете название: `brand.name`, `seo.title`, `seo.description`, `hero.stamp` во всех словарях, размер `.footer-wordmark` в `globals.css`, а также `public/og.jpg` и `src/app/icon.svg`.
- **OG-обложка.** `public/og.jpg` (1200×630) — собрана из `public/works/emotion/01-interior.webp` и SVG-текста бренда.
- **Цвета, шрифты, анимации.** `src/app/globals.css`: палитра и шрифты в `@theme` (bone, paper, cream, sand, ink, clay, clay-light, olive), утилиты, keyframes, правила `prefers-reduced-motion`.

## Площадки и перелинковка

Сайт — центральный узел микросистемы «Telegram-канал ↔ сайт ↔ YouTube / TikTok / Instagram». Все внешние ссылки живут в одном файле `src/data/site.ts`:

- `contactChannels` — Telegram-бот [`@bt_art_studio_bot`](https://t.me/bt_art_studio_bot), WhatsApp (`+381 62 863 3487`), e-mail (`bt.art.studio1@gmail.com`);
- `socialLinks` — [YouTube](https://www.youtube.com/channel/UCxqza1ZvRQQ3z7x1vw00bhQ), [TikTok](https://www.tiktok.com/@bt_art_studio), [Instagram](https://www.instagram.com/bt.art.studio1/), [Telegram-бот](https://t.me/bt_art_studio_bot) (карточка соцсетей и футер);
- `videoItems` — карточки видео в секции «Видео» (постеры и подписи — демо, ссылки — на реальные каналы).

Исходящие ссылки на площадки автоматически получают UTM-метки через `withUtm(href, campaign)` из `src/lib/utm.ts`: `utm_source=site`, `utm_medium=social`, `utm_campaign=<youtube|tiktok|instagram|telegram>`. Так переходы с сайта видны в статистике площадок.

### Обратные ссылки: площадки → сайт

Ссылки на сайт с площадок размечаются `utm_source=<площадка>&utm_medium=<bio|channel|...>&utm_campaign=<...>`:

| Откуда | Куда | Пример ссылки |
| --- | --- | --- |
| Telegram-канал (описание / закреп) | сайт | `https://bt-art-studio.vercel.app/ru?utm_source=telegram&utm_medium=channel&utm_campaign=bio` |
| YouTube (о канале / описание видео) | сайт | `https://bt-art-studio.vercel.app/ru?utm_source=youtube&utm_medium=channel&utm_campaign=about` |
| TikTok (bio) | сайт | `https://bt-art-studio.vercel.app/ru?utm_source=tiktok&utm_medium=bio&utm_campaign=bio` |
| Instagram (bio / ссылка в шапке) | сайт | `https://bt-art-studio.vercel.app/ru?utm_source=instagram&utm_medium=bio&utm_campaign=bio` |

Шаблоны описаний (подставить ссылку на сайт и ссылки на остальные площадки):

- **Telegram-канал:** «B&T Art Studio — мастерская ручных работ. Светильники, живопись и панно, стены под камень, подвазонники. Все работы и паспорта — на сайте: `<ссылка>`. Видео — YouTube и TikTok: `<ссылки>`.»
- **YouTube (о канале):** «B&T Art Studio — мастерская ручных работ. Процесс, детали и работы целиком. Экспозиция и паспорта работ — на сайте: `<ссылка>`.»
- **TikTok / Instagram (bio):** «B&T Art Studio · ручная работа · работы и паспорта — `<ссылка>`».

## Анимации и доступность

- Все GSAP-анимации обёрнуты в `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`; при `prefers-reduced-motion: reduce` Lenis не создаётся, CSS-анимации отключаются, горизонтальная лента направлений остаётся обычным скроллом, ленты «Фрагментов» — горизонтальным скроллом.
- `Directions` на десктопе использует ScrollTrigger `pin` + горизонтальный `x`-твин; клик по карточке направления отправляет `CustomEvent("works:filter", { detail: id | "all" })` и плавно прокручивает к `#gallery`, где `Gallery` применяет фильтр.
- `ArtworkModal` рендерится в `document.body` через портал (`z-[120]`): закрытие по Esc и клику по фону, удержание фокуса внутри окна, возврат фокуса на карточку-открывашку, блокировка прокрутки (`lockScroll`/`unlockScroll`). Внутри — галерея всех фото работы (клик по миниатюре, стрелки, клавиши ←/→, счётчик «N фото», сброс кадра при переключении работы) и паспорт из 4 блоков.
- Есть skip-link, `aria-label`/`aria-pressed`/`aria-live` для интерактивных элементов.
- Неизвестные адреса (`/xx`, `/foo`, `/ru/nope`) отдают статус 404 и брендированную страницу `src/app/global-not-found.tsx` (включена через `experimental.globalNotFound` в `next.config.ts`) со ссылками на все 6 языков.

## Контентная политика

На сайте нет и не должно появляться цен, стоимости, прайсов, корзин, кнопок «Купить»/«Заказать», скидок, акций, перечня «услуг», формулировок «под ключ» и маркетинговых обещаний. В описаниях работ недопустимы формулировки «бюджет», «кастомный размер», «индивидуальный проект», «изготовление под заказ» и т. п. CTA только нейтральные: «Смотреть экспозицию», «Видео работ», «Смотреть на YouTube/TikTok», «Написать в Telegram/WhatsApp/на почту», «Наверх». При правке словарей придерживайтесь этого правила.

## Деплой

### Vercel

Сайт уже задеплоен: https://bt-art-studio.vercel.app. Проект `andy-s-projects26/bt-art-studio` связан с репозиторием GitHub, поэтому каждый push в `main` автоматически деплоится в production. В настройках проекта задана переменная `NEXT_PUBLIC_SITE_URL=https://bt-art-studio.vercel.app` (Production и Development).

Если пересоздаёте проект с нуля:

1. Импортировать репозиторий `https://github.com/solomonczyk/B-T-Art-Studio.git` в Vercel (Framework Preset: Next.js, Build Command: `next build`, Output: `.next`).
2. Задать `NEXT_PUBLIC_SITE_URL` (например, `https://bt-art-studio.vercel.app` или собственный домен).
3. Либо из CLI: `npx vercel` / `npx vercel --prod` (потребуется `vercel login`).

### Свой хостинг

```bash
npm ci
npm run build
npm run start   # слушает 3000; поставьте за Caddy/nginx с HTTPS
```

Для бесплатного поддомена подойдут DuckDNS + Let's Encrypt (Caddy сделает сертификат автоматически) или быстрый туннель `cloudflared tunnel --url http://localhost:3000`. При желании сайт можно выгрузить статикой (`output: "export"` в `next.config.ts`) — все страницы и так статические, но тогда недоступны `next/image`-оптимизация на сервере и редирект `/` → `/ru` средствами Next.

## Скрипты

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Дев-сервер Next.js с Turbopack |
| `npm run build` | Production-сборка (SSG для 6 локалей) |
| `npm run start` | Запуск production-сборки |
| `npm run lint` | Проверка ESLint |
| `npm run typecheck` | Проверка типов (`tsc --noEmit`) |
| `npm run postinstall` | Автозапуск после установки: `fix-bin-shims.mjs` (актуально только для Windows с `&` в пути) |

## Репозиторий

`https://github.com/solomonczyk/B-T-Art-Studio.git` (ветка `main`).
