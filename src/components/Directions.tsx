"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { categoriesBase, type CategoryId } from "@/data/works";
import { useI18n } from "./I18nProvider";

const CARD_WIDTHS: Record<CategoryId, string> = {
  light: "w-[74vw] sm:w-[50vw] md:w-[40vw] lg:w-[min(28vw,37vh)]",
  painting: "w-[74vw] sm:w-[50vw] md:w-[40vw] lg:w-[min(28vw,37vh)]",
  walls: "w-[80vw] sm:w-[56vw] md:w-[44vw] lg:w-[min(33vw,45vh)]",
  planters: "w-[74vw] sm:w-[50vw] md:w-[40vw] lg:w-[min(28vw,37vh)]",
};

const CARD_OFFSETS: Record<CategoryId, string> = {
  light: "lg:-translate-y-2",
  painting: "lg:translate-y-4",
  walls: "lg:-translate-y-3",
  planters: "lg:translate-y-2",
};

export function Directions() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${getDistance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressRef.current) {
                gsap.set(progressRef.current, { scaleX: self.progress });
              }
            },
          },
        });

        const cards = gsap.utils.toArray<HTMLElement>(".direction-card", track);
        cards.forEach((card) => {
          const media = card.querySelector<HTMLElement>(".direction-media");
          if (!media) return;

          gsap.fromTo(
            media,
            { xPercent: -5, scale: 1.12 },
            {
              xPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const applyFilter = (id: CategoryId | "all") => {
    window.dispatchEvent(new CustomEvent("works:filter", { detail: id }));
    scrollToId("gallery");
  };

  return (
    <section
      id="directions"
      ref={sectionRef}
      className="relative overflow-hidden bg-paper text-ink lg:h-[100svh]"
    >
      <div className="flex h-full flex-col pb-7 pt-24 md:pt-28 lg:pb-6 lg:pt-24">
        {/* Заголовок секции */}
        <div className="wrap flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay">
                {dict.directions.label}
              </span>
              <span className="h-px w-16 bg-ink/20" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.7rem,8vw,4.2rem)] font-light leading-[0.92] tracking-[-0.03em] lg:mt-5 lg:text-[clamp(3rem,5vw,5.4rem)]">
              {dict.directions.title}{" "}
              <span className="italic text-clay">{dict.directions.titleAccent}</span>
            </h2>
          </div>

          <div className="flex max-w-[25rem] flex-col gap-2.5 lg:items-end lg:pb-1 lg:text-right">
            <p className="text-[0.92rem] leading-relaxed text-ink/62 md:text-[0.96rem]">
              {dict.directions.description}
            </p>
            <span className="directions-hint-scroll hidden items-center gap-2 font-condensed text-[0.64rem] uppercase tracking-[0.2em] text-clay lg:inline-flex">
              <MoveRight className="h-4 w-4" strokeWidth={1.5} />
              {dict.directions.hint}
            </span>
            <span className="directions-hint-swipe inline-flex items-center gap-1.5 font-condensed text-[0.62rem] uppercase tracking-[0.2em] text-clay lg:hidden">
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </span>
          </div>
        </div>

        {/* Горизонтальная лента */}
        <div className="relative mt-7 flex min-h-0 flex-1 items-center md:mt-9 lg:mt-4">
          <div
            ref={trackRef}
            className="no-scrollbar directions-track flex w-full snap-x snap-mandatory items-center gap-5 overflow-x-auto px-5 pb-3 md:gap-7 md:px-10 lg:gap-7 lg:px-[7vw] lg:pb-0 xl:gap-9 xl:px-[8vw]"
          >
            {categoriesBase.map((category) => {
              const copy = dict.categories[category.id];
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => applyFilter(category.id)}
                  aria-label={`${dict.directions.openHint}: ${copy.label}`}
                  className={cn(
                    "direction-card group relative shrink-0 snap-center text-left transition-transform duration-500 lg:will-change-transform",
                    CARD_WIDTHS[category.id],
                    CARD_OFFSETS[category.id],
                  )}
                >
                  <div
                    className="relative overflow-hidden rounded-[26px] bg-sand md:rounded-[34px]"
                    style={{ aspectRatio: `${category.width} / ${category.height}` }}
                  >
                    <div className="direction-media absolute inset-0">
                      <Image
                        src={category.image}
                        alt={`${copy.label} — ${copy.description}`}
                        fill
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 56vw, 82vw"
                        className="direction-img object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />

                    <span className="absolute left-5 top-4 font-condensed text-[2.7rem] font-light leading-none text-cream md:left-6 md:top-5 md:text-[3.4rem]">
                      {category.index}
                    </span>
                    <span className="absolute right-4 top-5 rounded-full border border-cream/25 bg-ink/25 px-3 py-1.5 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-cream backdrop-blur-md md:right-5 md:top-6">
                      {copy.label}
                    </span>
                    <span className="absolute bottom-5 right-5 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:h-14 md:w-14">
                      <ArrowUpRight className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-ink/15 pt-4 md:mt-5">
                    <div>
                      <h3 className="font-display text-[1.85rem] font-normal leading-none md:text-[2.15rem]">
                        {copy.label}
                      </h3>
                      <p className="mt-2 max-w-[27rem] text-[0.88rem] leading-relaxed text-ink/60 md:text-[0.92rem]">
                        {copy.description}
                      </p>
                    </div>
                    <span className="mt-1 hidden shrink-0 items-center gap-1.5 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-clay xl:inline-flex">
                      {dict.directions.openHint}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Финальная карточка уводит ко всей экспозиции */}
            <button
              type="button"
              onClick={() => applyFilter("all")}
              aria-label={`${dict.directions.endCardCta}: ${dict.directions.endCardTitle}`}
              className="direction-card group relative flex aspect-[4/5] w-[72vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[26px] bg-ink p-6 text-left text-cream transition-transform duration-500 sm:w-[46vw] md:w-[36vw] md:rounded-[34px] md:p-8 lg:w-[min(25vw,33vh)] lg:translate-y-3"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-clay/40 blur-[70px] transition-transform duration-700 group-hover:scale-125"
              />
              <div className="relative flex items-start justify-between">
                <span className="font-condensed text-[0.66rem] uppercase tracking-[0.24em] text-clay-light">
                  {dict.directions.endCardIndex}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 transition-colors duration-500 group-hover:bg-cream group-hover:text-ink">
                  <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
                </span>
              </div>
              <div className="relative">
                <h3 className="font-display text-[clamp(2.2rem,3.2vw,3.2rem)] font-light leading-[0.95]">
                  {dict.directions.endCardTitle}
                </h3>
                <p className="mt-3 max-w-[19rem] text-[0.9rem] leading-relaxed text-cream/60">
                  {dict.directions.endCardText}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-clay-light/50 pb-1.5 font-condensed text-[0.66rem] uppercase tracking-[0.2em] text-clay-light">
                  {dict.directions.endCardCta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Прогресс горизонтальной прокрутки */}
        <div className="directions-progress wrap mt-2 hidden items-center gap-4 lg:flex">
          <span className="font-condensed text-[0.62rem] tracking-[0.2em] text-ink/40">01</span>
          <div className="h-px flex-1 bg-ink/15">
            <div ref={progressRef} className="h-[2px] -translate-y-px origin-left scale-x-0 bg-clay" />
          </div>
          <span className="font-condensed text-[0.62rem] tracking-[0.2em] text-ink/40">05</span>
        </div>
      </div>
    </section>
  );
}
