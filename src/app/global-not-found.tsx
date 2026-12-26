import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/app/fonts";
import { localeMeta, locales } from "@/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — B&T Art Studio",
  description: "Страница не найдена. Page not found.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="ru">
      <body className={`${fontVariables} bg-ink text-cream`}>
        <main className="relative flex min-h-dvh flex-col justify-between overflow-hidden px-5 py-6 md:px-10 md:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[18vw] top-1/2 h-[70vw] w-[70vw] -translate-y-1/2 rounded-full bg-clay/20 blur-[120px]"
          />

          <Link
            href="/ru"
            aria-label="B&T Art Studio"
            className="relative z-10 inline-flex w-fit items-center gap-3 text-cream"
          >
            <svg viewBox="0 0 40 40" aria-hidden="true" className="h-8 w-8 shrink-0 md:h-9 md:w-9">
              <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M20 2a18 18 0 0 1 18 18H20V2Z" fill="var(--color-clay)" />
              <circle cx="20" cy="20" r="3.4" fill="currentColor" />
            </svg>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.5rem] font-medium tracking-[-0.01em] md:text-[1.65rem]">
                B&amp;T Art Studio
              </span>
              <span className="mt-1 font-condensed text-[0.58rem] uppercase tracking-[0.24em] opacity-60">
                handmade studio
              </span>
            </span>
          </Link>

          <div className="relative z-10 py-16">
            <p className="font-condensed text-[0.68rem] uppercase tracking-[0.28em] text-clay-light">
              Ошибка · Error · Greška · Erreur · Помилка · Fehler
            </p>
            <p
              aria-hidden="true"
              className="mt-4 font-display text-[clamp(7rem,28vw,24rem)] font-medium leading-[0.8] tracking-[-0.05em] text-cream"
            >
              404
            </p>
            <h1 className="mt-8 max-w-2xl font-display text-[clamp(1.7rem,3.4vw,2.8rem)] leading-[1.1]">
              Такой страницы нет.{" "}
              <span className="italic text-cream/60">This page does not exist.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-cream/60">
              Возможно, адрес изменился или в нём опечатка. Начните с главной страницы или выберите
              язык.
            </p>
          </div>

          <nav aria-label="Языки сайта" className="relative z-10">
            <p className="mb-3 font-condensed text-[0.62rem] uppercase tracking-[0.24em] text-cream/45">
              Перейти на сайт · Go to the site
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {locales.map((code) => (
                <li key={code}>
                  <Link
                    href={`/${code}`}
                    hrefLang={localeMeta[code].htmlLang}
                    className="group inline-flex items-baseline gap-2 font-display text-[1.35rem] text-cream/85 transition-colors hover:text-clay-light"
                  >
                    {localeMeta[code].label}
                    <span className="font-condensed text-[0.6rem] uppercase tracking-[0.2em] text-cream/40 transition-colors group-hover:text-clay-light">
                      {localeMeta[code].short}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </main>
      </body>
    </html>
  );
}
