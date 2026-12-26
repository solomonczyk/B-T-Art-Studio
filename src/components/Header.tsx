"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { lockScroll, scrollToId, unlockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { navItems, socialLinks } from "@/data/site";
import { localeMeta, locales, type Locale } from "@/i18n";
import { useI18n } from "./I18nProvider";
import { Logo } from "./Logo";

export function Header() {
  const { dict, locale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScrolled(self.scroll() > 36);
        if (progressRef.current) {
          gsap.set(progressRef.current, { scaleX: self.progress });
        }
      },
      onRefresh: (self) => {
        setScrolled(self.scroll() > 36);
        if (progressRef.current) {
          gsap.set(progressRef.current, { scaleX: self.progress });
        }
      },
    });

    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    lockScroll();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const id = href.replace("#", "");
    if (menuOpen) {
      setMenuOpen(false);
      window.setTimeout(() => scrollToId(id), 90);
    } else {
      scrollToId(id);
    }
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (menuOpen) {
      setMenuOpen(false);
      window.setTimeout(() => scrollToId("top"), 90);
    } else {
      scrollToId("top");
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,color,border-color,backdrop-filter] duration-500",
          solid
            ? "border-ink/10 bg-bone/90 text-ink backdrop-blur-xl"
            : "border-transparent bg-transparent text-cream",
        )}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-4 md:h-[84px]">
          <Logo onClick={handleLogoClick} className="relative z-10" />

          <nav aria-label={dict.nav.directions} className="hidden items-center gap-7 xl:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className="group relative py-1 text-[0.82rem] font-medium tracking-[0.02em] opacity-80 transition-opacity hover:opacity-100"
              >
                {dict.nav[item.id]}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitch locale={locale} label={dict.ui.language} className="hidden md:flex" />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? dict.ui.close : dict.ui.menu}
              className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-current/25 transition-colors duration-300 hover:bg-current/10 xl:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-clay"
        />
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={dict.ui.menu}
          className="animate-fade-in fixed inset-0 z-40 flex flex-col overflow-x-hidden overflow-y-auto bg-ink text-cream xl:hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-24 h-[28rem] w-[28rem] rounded-full bg-clay/25 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 select-none font-display text-[46vw] leading-[0.7] text-cream/[0.035]"
          >
            {localeMeta[locale].short}
          </div>

          <div className="wrap relative flex min-h-full flex-1 flex-col justify-between gap-10 pb-8 pt-28 md:pt-32">
            <nav aria-label={dict.nav.directions} className="flex flex-col">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  style={{ animationDelay: `${90 + index * 65}ms` }}
                  className="menu-link group flex items-baseline gap-4 border-b border-cream/10 py-3.5 md:py-4"
                >
                  <span className="font-condensed text-[0.68rem] tracking-[0.24em] text-clay-light">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[2.5rem] font-light leading-[0.95] transition-colors duration-300 group-hover:text-clay-light md:text-[3.4rem]">
                    {dict.nav[item.id]}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-6">
              <div>
                <p className="font-condensed text-[0.65rem] uppercase tracking-[0.24em] text-cream/45">
                  {dict.ui.language}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {locales.map((code) => (
                    <a
                      key={code}
                      href={`/${code}`}
                      hrefLang={localeMeta[code].htmlLang}
                      lang={localeMeta[code].htmlLang}
                      aria-current={code === locale ? "page" : undefined}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 font-condensed text-[0.7rem] uppercase tracking-[0.16em] transition-colors",
                        code === locale
                          ? "border-clay-light bg-clay-light/15 text-clay-light"
                          : "border-cream/20 text-cream/70 hover:border-cream/50 hover:text-cream",
                      )}
                    >
                      {localeMeta[code].short}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/60">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-cream/25 underline-offset-4 transition-colors hover:text-cream"
                  >
                    {social.label} · {social.handle}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function LanguageSwitch({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("items-center gap-1.5", className)}>
      {locales.map((code, index) => (
        <span key={code} className="flex items-center gap-1.5">
          {index > 0 ? <span className="h-2.5 w-px bg-current opacity-20" aria-hidden="true" /> : null}
          <a
            href={`/${code}`}
            hrefLang={localeMeta[code].htmlLang}
            lang={localeMeta[code].htmlLang}
            title={localeMeta[code].label}
            aria-label={localeMeta[code].label}
            aria-current={code === locale ? "page" : undefined}
            className={cn(
              "font-condensed text-[0.68rem] uppercase tracking-[0.16em] transition-opacity duration-300",
              code === locale
                ? "opacity-100 underline decoration-clay decoration-2 underline-offset-[6px]"
                : "opacity-55 hover:opacity-100",
            )}
          >
            {localeMeta[code].short}
          </a>
        </span>
      ))}
    </div>
  );
}
