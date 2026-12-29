"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { categoryIds, worksBase, type CategoryId, type WorkId } from "@/data/works";
import { ArtworkModal } from "./ArtworkModal";
import { useI18n } from "./I18nProvider";

type Filter = CategoryId | "all";

const CARD_LAYOUTS = [
  {
    cols: "md:col-start-1 md:col-end-7",
    offset: "md:mt-0",
    mobile: "",
  },
  {
    cols: "md:col-start-8 md:col-end-13",
    offset: "md:mt-[9vh] lg:mt-[17vh]",
    mobile: "ml-auto w-[86%] md:ml-0 md:w-auto",
  },
  {
    cols: "md:col-start-2 md:col-end-8",
    offset: "md:mt-[5vh] lg:mt-[7vh]",
    mobile: "",
  },
  {
    cols: "md:col-start-9 md:col-end-13",
    offset: "md:mt-[12vh] lg:mt-[22vh]",
    mobile: "ml-auto w-[78%] md:ml-0 md:w-auto",
  },
  {
    cols: "md:col-start-1 md:col-end-7",
    offset: "md:mt-[4vh] lg:mt-[5vh]",
    mobile: "",
  },
  {
    cols: "md:col-start-7 md:col-end-13",
    offset: "md:mt-[9vh] lg:mt-[17vh]",
    mobile: "ml-auto w-[88%] md:ml-0 md:w-auto",
  },
  {
    cols: "md:col-start-2 md:col-end-8",
    offset: "md:mt-[5vh] lg:mt-[8vh]",
    mobile: "",
  },
  {
    cols: "md:col-start-8 md:col-end-13",
    offset: "md:mt-[10vh] lg:mt-[19vh]",
    mobile: "ml-auto w-[84%] md:ml-0 md:w-auto",
  },
  {
    cols: "md:col-start-1 md:col-end-6",
    offset: "md:mt-[4vh] lg:mt-[6vh]",
    mobile: "",
  },
  {
    cols: "md:col-start-7 md:col-end-13",
    offset: "md:mt-[11vh] lg:mt-[22vh]",
    mobile: "ml-auto w-[90%] md:ml-0 md:w-auto",
  },
  {
    cols: "md:col-start-4 md:col-end-10",
    offset: "md:mt-[8vh] lg:mt-[14vh]",
    mobile: "",
  },
];

/** Откуда «вылетает» карточка при появлении: чередование направлений и наклонов. */
const REVEALS = [
  { x: -90, y: 40, rotate: -2.2 },
  { x: 100, y: 70, rotate: 2.4 },
  { x: -30, y: 110, rotate: -1.2 },
  { x: 95, y: -20, rotate: 2 },
  { x: -110, y: 30, rotate: -2.6 },
  { x: 80, y: 90, rotate: 1.8 },
  { x: -70, y: 100, rotate: 2.2 },
  { x: 110, y: 30, rotate: -2 },
  { x: -95, y: 80, rotate: 1.6 },
  { x: 90, y: -10, rotate: -2.2 },
  { x: 45, y: 105, rotate: -1.7 },
];

export function Gallery() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [modalId, setModalId] = useState<WorkId | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? worksBase : worksBase.filter((work) => work.category === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const map = new Map<CategoryId, number>();
    for (const id of categoryIds) {
      map.set(
        id,
        worksBase.filter((work) => work.category === id).length,
      );
    }
    return map;
  }, []);

  /* Фильтр можно переключить из секции «Направления» */
  useEffect(() => {
    const onFilter = (event: Event) => {
      const detail = (event as CustomEvent<unknown>).detail;
      if (detail === "all" || (typeof detail === "string" && categoryIds.includes(detail as CategoryId))) {
        setFilter(detail as Filter);
        setModalId(null);
      }
    };
    window.addEventListener("works:filter", onFilter);
    return () => window.removeEventListener("works:filter", onFilter);
  }, []);

  /* Вступление секции анимируется один раз и не пересоздаётся при смене фильтра */
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.utils.toArray<HTMLElement>("[data-gallery-intro]", section);
        if (intro.length) {
          gsap.from(intro, {
            y: 42,
            autoAlpha: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  /* Карточки: при смене фильтра высота секции меняется — пересобираем триггеры */
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".gallery-card", section);
        cards.forEach((card, index) => {
          const reveal = REVEALS[index % REVEALS.length];
          gsap.fromTo(
            card,
            { autoAlpha: 0, x: reveal.x, y: reveal.y, rotate: reveal.rotate },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              rotate: 0,
              duration: 1.15,
              ease: "power3.out",
              delay: (index % 3) * 0.07,
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            },
          );

          const media = card.querySelector<HTMLElement>(".gallery-media");
          if (media) {
            gsap.fromTo(
              media,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.5,
                },
              },
            );
          }
        });

        /* После смены фильтра высота секции меняется — пересчитываем триггеры */
        const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(raf);
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [filter] },
  );

  const modalWork = modalId ? worksBase.find((work) => work.id === modalId) ?? null : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink py-24 text-cream md:py-32 xl:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-24 h-[34rem] w-[34rem] rounded-full bg-clay/15 blur-[130px]" />
        <div className="absolute bottom-10 right-[-6vw] h-[28rem] w-[28rem] rounded-full bg-olive/15 blur-[120px]" />
        <div className="text-outline-cream absolute right-[-2vw] top-4 select-none font-display text-[24vw] italic leading-none opacity-70">
          02
        </div>
      </div>

      <div className="wrap relative">
        {/* Заголовок */}
        <div data-gallery-intro className="flex items-center gap-5">
          <span className="whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay-light">
            {dict.gallery.label}
          </span>
          <span className="museum-rule" aria-hidden="true" />
          <span className="hidden whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-cream/35 sm:block">
            {dict.brand.name}
          </span>
        </div>

        <div className="mt-8 grid items-end gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <h2
            data-gallery-intro
            className="font-display text-[clamp(2.8rem,7.5vw,6.4rem)] font-light leading-[0.9] tracking-[-0.03em] lg:col-span-7"
          >
            {dict.gallery.title}{" "}
            <span className="italic text-clay-light">{dict.gallery.titleAccent}</span>
          </h2>
          <p
            data-gallery-intro
            className="max-w-[28rem] text-[0.95rem] leading-relaxed text-cream/60 lg:col-span-4 lg:col-start-9 lg:justify-self-end"
          >
            {dict.gallery.description}
          </p>
        </div>

        {/* Фильтры */}
        <div
          data-gallery-intro
          className="mt-10 flex flex-col gap-5 border-y border-cream/12 py-5 md:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="font-condensed text-[0.64rem] uppercase tracking-[0.22em] text-cream/40">
              {dict.gallery.filterLabel}
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label={dict.gallery.filterLabel}>
              <button
                type="button"
                onClick={() => setFilter("all")}
                aria-pressed={filter === "all"}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8rem] font-medium transition-all duration-300",
                  filter === "all"
                    ? "border-clay-light bg-clay-light text-ink"
                    : "border-cream/20 text-cream/70 hover:border-cream/45 hover:text-cream",
                )}
              >
                {dict.gallery.all}
                <span
                  className={cn(
                    "font-condensed text-[0.64rem] tracking-[0.12em]",
                    filter === "all" ? "text-ink/55" : "text-cream/40",
                  )}
                >
                  {worksBase.length}
                </span>
              </button>
              {categoryIds.map((id) => {
                const active = filter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFilter(id)}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8rem] font-medium transition-all duration-300",
                      active
                        ? "border-clay-light bg-clay-light text-ink"
                        : "border-cream/20 text-cream/70 hover:border-cream/45 hover:text-cream",
                    )}
                  >
                    {dict.categories[id].label}
                    <span
                      className={cn(
                        "font-condensed text-[0.64rem] tracking-[0.12em]",
                        active ? "text-ink/55" : "text-cream/40",
                      )}
                    >
                      {counts.get(id) ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p
            aria-live="polite"
            className="flex shrink-0 items-center gap-3 font-condensed text-[0.66rem] uppercase tracking-[0.22em] text-cream/45"
          >
            <span>{dict.gallery.shownPrefix}</span>
            <span className="text-clay-light">
              {String(visible.length).padStart(2, "0")} / {String(worksBase.length).padStart(2, "0")}
            </span>
          </p>
        </div>

        {/* Хаотичная 12-колоночная сетка */}
        <div className="mt-12 grid grid-cols-1 gap-y-14 md:mt-16 md:grid-cols-12 md:gap-x-6 md:gap-y-0 lg:gap-x-8">
          {visible.map((work, index) => {
            const layout = CARD_LAYOUTS[index % CARD_LAYOUTS.length];
            const copy = dict.works[work.id];
            const category = dict.categories[work.category];
            const cover = work.images[0];

            return (
              <article
                key={work.id}
                className={cn("gallery-card relative", layout.cols, layout.offset, layout.mobile)}
              >
                <button
                  type="button"
                  onClick={() => setModalId(work.id)}
                  aria-label={`${dict.ui.openWork}: ${copy.kind} «${copy.title}»`}
                  aria-haspopup="dialog"
                  className="group block w-full text-left"
                >
                  <div
                    className="relative overflow-hidden rounded-[22px] bg-ink-soft md:rounded-[28px]"
                    style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
                  >
                    <div className="gallery-media absolute inset-[-9%]">
                      <Image
                        src={cover.src}
                        alt={copy.alt}
                        fill
                        sizes="(min-width: 1024px) 46vw, (min-width: 768px) 50vw, 90vw"
                        className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/0 to-ink/25" />

                    <span className="absolute left-4 top-4 font-condensed text-[2.4rem] font-light leading-none text-cream drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] md:left-5 md:top-5 md:text-[3rem]">
                      {work.number}
                    </span>
                    <span className="absolute right-4 top-5 rounded-full border border-cream/25 bg-ink/30 px-3 py-1.5 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-cream backdrop-blur-md md:right-5 md:top-5">
                      {category.label}
                    </span>

                    {work.images.length > 1 ? (
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-ink/35 px-3 py-1.5 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-cream/90 backdrop-blur-md md:bottom-5 md:left-5">
                        <span className="text-clay-light">{String(work.images.length).padStart(2, "0")}</span>
                        {dict.ui.photos}
                      </span>
                    ) : null}

                    <span className="absolute bottom-5 right-5 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:h-14 md:w-14">
                      <ArrowUpRight className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-cream/12 pt-3.5 md:mt-5 md:pt-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-condensed text-[0.62rem] uppercase tracking-[0.2em] text-clay-light">
                        <span>{work.number}</span>
                        <span className="h-px w-5 bg-cream/25" aria-hidden="true" />
                        <span>{copy.kind}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-[1.8rem] font-light leading-[0.95] md:text-[2.1rem]">
                        {copy.title}
                      </h3>
                    </div>
                    <div className="shrink-0 pt-0.5 text-right">
                      <p className="max-w-[10rem] font-condensed text-[0.6rem] uppercase leading-relaxed tracking-[0.18em] text-cream/40">
                        {copy.genre}
                      </p>
                      <p className="mt-1.5 font-condensed text-[0.68rem] tracking-[0.16em] text-cream/55">
                        {work.year}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {modalWork ? (
        <ArtworkModal
          work={modalWork}
          works={visible.some((item) => item.id === modalWork.id) ? visible : worksBase}
          onSelect={(id) => setModalId(id)}
          onClose={() => setModalId(null)}
        />
      ) : null}
    </section>
  );
}
