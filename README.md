# B&T Art Studio — сайт-портфолио арт-мастерской

Одностраничный лендинг-портфолио мастерской **B&T Art Studio**: ручные люстры, подвазонники из пенопласта, картины и стены под камень. На сайте только сами работы (название, жанр, материалы, размеры, составляющие, описание), видео, ссылки на соцсети и контакты — без цен, стоимости, покупок, заказов, скидок и услуг.

**Прод:** https://bt-art-studio.vercel.app (Vercel-проект `andy-s-projects26/bt-art-studio`, подключён к GitHub — push в `main` запускает автодеплой).

> **Важно:** это демонстрационная версия. Названия работ, изображения, видео, ссылки на YouTube/TikTok/Telegram, телефон и почта — **заглушки**. В футере выводится дисклеймер `dict.footer.demoNotice` («Демонстрационная версия: названия работ, изображения, видео и контакты — заглушки»), переведённый на все 6 языков. Перед публикацией замените данные в `src/data/works.ts`, `src/data/site.ts`, `public/works/`, `public/og.jpg` и тексты в `src/i18n/*.ts`.

## Стек

- **Next.js 16.2.6** (App Router, статическая генерация всех 6 локалей) + **React 19.2.4** + **TypeScript**
- **Tailwind CSS v4** (тема в `src/app/globals.css` через `@theme`)
- **GSAP 3.15** + ScrollTrigger + `@gsap/react`, **Lenis** для плавного скролла
- **lucide-react**, `clsx`, `tailwind-merge`
- Шрифты `next/font/google`: Cormorant Garamond (display), Manrope (текст), Oswald (подписи)
- `sharp` (dev) — генерация демо-изображений и OG-обложки

## Запуск

Требуется Node.js 20.9+ (проверено на Node 24).

```bash
npm install
npm run dev        # http://localhost:3000 → редирект на /ru
npm run build      # production-сборка (SSG для /ru /en /sr /fr /uk /de)
npm run start      # запуск production-сборки
npm run lint       # ESLint
npm run typecheck  # проверка типов (tsc --noEmit)
npm run artworks   # перегенерировать демо-изображения public/works/*.webp (~2–3 мин)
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
    ArtworkModal.tsx                # модалка работы (portal, клавиатура, focus trap, lockScroll)
    WorkBreakdown.tsx               # разбор люстры «Тектоника»: hotspot-точки, sticky-панель, tilt
    Fragments.tsx                   # «Фрагменты» — две бегущие ленты работ крупным планом
    VideoChannels.tsx               # YouTube и TikTok карточки
    Contact.tsx                     # контакты и соцсети
    Footer.tsx                      # футер, демо-дисклеймер, крупный словесный знак
    Logo.tsx, RotatingStamp.tsx, SmoothScroll.tsx, I18nProvider.tsx, icons.tsx
  data/
    works.ts                        # 10 работ: id, категория, год, изображение, пропорции, hotspots, fragments
    site.ts                         # контакты, соцсети, видео, навигация (всё — заглушки)
  i18n/                             # словари и типы
  lib/
    gsap.ts                         # регистрация плагинов GSAP
    scroll.ts                       # Lenis, scrollToId, lockScroll/unlockScroll
    utils.ts                        # cn()
public/
  works/*.webp                      # 10 демо-изображений работ
  og.jpg                            # OG-обложка 1200×630
scripts/
  generate-artworks.mjs             # генератор демо-изображений (sharp + SVG)
  fix-bin-shims.mjs                 # postinstall: чинит .cmd-обёртки npm при `&` в пути (Windows)
```

### Секции страницы (по порядку)

`top` (Hero) → Ticker → `manifest` → `directions` → `gallery` → `breakdown` → Fragments → `video` → `contact` → Footer.

## Как менять контент

- **Работы.** `src/data/works.ts`: `worksBase` (id, номер, категория, год, путь к изображению, ширина/высота), `categoryIds`, `breakdownBase` (работа и координаты hotspot-точек в процентах), `fragmentRows`. Тексты работ — `dict.works[workId]` во всех словарях.
- **Изображения.** Положите файлы в `public/works/` и обновите пути и пропорции в `worksBase`. Для демо их можно перегенерировать: `npm run artworks`.
- **Контакты и ссылки.** `src/data/site.ts`: `contactChannels` (Telegram, WhatsApp, e-mail), `socialLinks` (YouTube, TikTok, Telegram), `videoItems` (постеры и ссылки роликов), `navItems`. Сейчас там заглушки (`@bt_art_studio`, `hello@bt-art-studio.example`, `+7 900 000-00-00`).
- **Тексты и заголовки.** `src/i18n/<locale>.ts`. В `manifest.statement` акцентные слова выделяются `*звёздочками*`.
- **Бренд.** Если меняете название: `brand.name`, `seo.title`, `seo.description`, `hero.stamp` во всех словарях, размер `.footer-wordmark` в `globals.css`, а также `public/og.jpg` и `src/app/icon.svg`.
- **OG-обложка.** `public/og.jpg` (1200×630). Сейчас собрана из `public/works/oreol.webp` и SVG-текста.
- **Цвета, шрифты, анимации.** `src/app/globals.css`: палитра и шрифты в `@theme` (bone, paper, cream, sand, ink, clay, clay-light, olive), утилиты, keyframes, правила `prefers-reduced-motion`.

## Анимации и доступность

- Все GSAP-анимации обёрнуты в `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`; при `prefers-reduced-motion: reduce` Lenis не создаётся, CSS-анимации отключаются, горизонтальная лента направлений остаётся обычным скроллом, ленты «Фрагментов» — горизонтальным скроллом.
- `Directions` на десктопе использует ScrollTrigger `pin` + горизонтальный `x`-твин; клик по карточке направления отправляет `CustomEvent("works:filter", { detail: id | "all" })` и плавно прокручивает к `#gallery`, где `Gallery` применяет фильтр.
- `ArtworkModal` рендерится в `document.body` через портал (`z-[120]`): закрытие по Esc и клику по фону, листание ←/→, удержание фокуса внутри окна, возврат фокуса на карточку-открывашку, блокировка прокрутки (`lockScroll`/`unlockScroll`).
- Есть skip-link, `aria-label`/`aria-pressed`/`aria-live` для интерактивных элементов.
- Неизвестные адреса (`/xx`, `/foo`, `/ru/nope`) отдают статус 404 и брендированную страницу `src/app/global-not-found.tsx` (включена через `experimental.globalNotFound` в `next.config.ts`) со ссылками на все 6 языков.

## Контентная политика

На сайте нет и не должно появляться цен, стоимости, прайсов, корзин, кнопок «Купить»/«Заказать», скидок, акций, перечня «услуг», формулировок «под ключ» и маркетинговых обещаний. CTA только нейтральные: «Смотреть экспозицию», «Видео работ», «Смотреть на YouTube/TikTok», «Написать в Telegram/WhatsApp/на почту», «Наверх». При правке словарей придерживайтесь этого правила.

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
| `npm run artworks` | Перегенерация демо-изображений в `public/works/` (занимает ~2–3 минуты) |
| `npm run postinstall` | Автозапуск после установки: `fix-bin-shims.mjs` (актуально только для Windows с `&` в пути) |

## Репозиторий

`https://github.com/solomonczyk/B-T-Art-Studio.git` (ветка `main`).
