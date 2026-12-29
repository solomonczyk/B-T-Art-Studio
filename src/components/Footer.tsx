"use client";

import { ArrowUp } from "lucide-react";
import { withUtm } from "@/lib/utm";
import { navItems, socialLinks } from "@/data/site";
import { LanguageSwitch } from "./Header";
import { Logo } from "./Logo";
import { useI18n } from "./I18nProvider";
import { StarMark } from "./icons";

export function Footer() {
  const { dict, locale } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-ink text-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-0 h-[24rem] w-[24rem] rounded-full bg-clay/15 blur-[120px]" />
      </div>

      <div className="wrap relative py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
          </div>

          <nav aria-label={dict.nav.directions} className="lg:col-span-4 lg:col-start-6">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 text-[0.9rem] text-cream/65 transition-colors duration-300 hover:text-cream"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 bg-clay-light/60 transition-all duration-300 group-hover:w-5"
                    />
                    {dict.nav[item.id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-10 lg:justify-self-end">
            <p className="font-condensed text-[0.62rem] uppercase tracking-[0.24em] text-cream/35">
              {dict.ui.language}
            </p>
            <LanguageSwitch
              locale={locale}
              label={dict.ui.language}
              className="mt-3 flex flex-wrap"
            />

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[0.8rem] text-cream/50">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={withUtm(social.href, social.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-cream/20 underline-offset-4 transition-colors duration-300 hover:text-cream"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Дисклеймер о демонстрационных данных */}
        <div className="mt-12 rounded-[22px] border border-cream/15 bg-cream/[0.04] px-5 py-4 md:mt-14 md:px-6">
          <p className="flex items-start gap-3 text-[0.84rem] leading-relaxed text-cream/65">
            <StarMark className="mt-0.5 h-4 w-4 shrink-0 text-clay-light" />
            <span>{dict.footer.demoNotice}</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-5 border-t border-cream/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-condensed text-[0.64rem] uppercase tracking-[0.2em] text-cream/40">
            © {year} {dict.brand.name} · {dict.footer.rights}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-4 py-2 font-condensed text-[0.66rem] uppercase tracking-[0.2em] text-cream/70 transition-colors duration-300 hover:border-cream/50 hover:text-cream"
          >
            {dict.footer.top}
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.6}
            />
          </a>
        </div>
      </div>

      {/* Крупный словесный знак */}
      <div aria-hidden="true" className="relative overflow-hidden">
        <p
          data-locale={locale}
          className="footer-wordmark text-outline-cream pointer-events-none select-none whitespace-nowrap px-3 pb-3 font-display font-light italic leading-[0.8] tracking-[-0.03em] md:px-10"
        >
          {dict.brand.name}
        </p>
      </div>
    </footer>
  );
}
