"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { breakdownBase, hotspotIds, worksBase, type HotspotId } from "@/data/works";
import { useI18n } from "./I18nProvider";

export function WorkBreakdown() {
  const { dict } = useI18n();
  const [active, setActive] = useState<HotspotId>("wave");
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const work = worksBase.find((item) => item.id === breakdownBase.workId) ?? worksBase[0];
  const cover = work.images[0];
  const copy = dict.works[work.id];
  const activeCopy = dict.breakdown.hotspots[active];
  const activeIndex = hotspotIds.indexOf(active);
  const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(hotspotIds.length).padStart(2, "0")}`;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.utils.toArray<HTMLElement>("[data-breakdown-intro]", section);
        if (intro.length) {
          gsap.from(intro, {
            y: 44,
            autoAlpha: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          });
        }

        const panel = section.querySelector<HTMLElement>(".breakdown-panel");
        if (panel) {
          gsap.from(panel, {
            y: 48,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 86%",
              once: true,
            },
          });
        }

        /* Лёгкий параллакс изображения вместе с точками */
        if (frameRef.current && mediaWrapRef.current) {
          gsap.fromTo(
            frameRef.current,
            { yPercent: -3.2, scale: 1.08 },
            {
              yPercent: 3.2,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: mediaWrapRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        }

        /* Наклон изображения за указателем на устройствах с мышью */
        const wrap = mediaWrapRef.current;
        const tilt = tiltRef.current;
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!finePointer || !wrap || !tilt) return;

        const rotX = gsap.quickTo(tilt, "rotateX", { duration: 0.8, ease: "power3.out" });
        const rotY = gsap.quickTo(tilt, "rotateY", { duration: 0.8, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const rect = wrap.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          rotY(px * 7);
          rotX(-py * 5);
        };
        const onLeave = () => {
          rotX(0);
          rotY(0);
        };

        wrap.addEventListener("pointermove", onMove);
        wrap.addEventListener("pointerleave", onLeave);

        return () => {
          wrap.removeEventListener("pointermove", onMove);
          wrap.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="breakdown"
      ref={sectionRef}
      className="relative bg-bone py-24 text-ink md:py-32 xl:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="text-outline-ink absolute -left-4 top-4 select-none font-condensed text-[30vw] leading-none opacity-60">
          03
        </div>
        <div className="absolute right-0 top-1/3 h-[30rem] w-[30rem] rounded-full bg-clay/10 blur-[130px]" />
      </div>

      <div className="wrap relative">
        {/* Заголовок */}
        <div data-breakdown-intro className="flex items-center gap-5">
          <span className="whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay">
            {dict.breakdown.label}
          </span>
          <span className="museum-rule text-ink" aria-hidden="true" />
          <span className="hidden whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-ink/40 sm:block">
            {dict.brand.name}
          </span>
        </div>

        <div className="mt-8 grid items-end gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <h2
            data-breakdown-intro
            className="font-display text-[clamp(2.7rem,7vw,6rem)] font-light leading-[0.9] tracking-[-0.03em] lg:col-span-7"
          >
            {dict.breakdown.title}{" "}
            <span className="italic text-clay">{dict.breakdown.titleAccent}</span>
          </h2>
          <p
            data-breakdown-intro
            className="max-w-[28rem] text-[0.95rem] leading-relaxed text-ink/62 lg:col-span-4 lg:col-start-9 lg:justify-self-end"
          >
            {dict.breakdown.lead}
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* Изображение с точками */}
          <div data-breakdown-intro className="lg:col-span-7">
            <div
              ref={mediaWrapRef}
              className="relative mx-auto max-w-[38rem] [perspective:1400px] lg:max-w-none"
            >
              <div
                ref={tiltRef}
                className="relative overflow-hidden rounded-[28px] bg-ink-soft shadow-[0_40px_90px_-40px_rgba(26,23,19,0.55)] [transform-style:preserve-3d] md:rounded-[36px]"
              >
                <div
                  ref={frameRef}
                  className="relative will-change-transform"
                  style={{ aspectRatio: `${cover.width} / ${cover.height}` }}
                >
                  <Image
                    src={cover.src}
                    alt={copy.alt}
                    fill
                    sizes="(min-width: 1024px) 56vw, 92vw"
                    className="object-cover"
                  />

                  {breakdownBase.hotspots.map((spot, index) => {
                    const spotCopy = dict.breakdown.hotspots[spot.id];
                    const isActive = active === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActive(spot.id)}
                        aria-label={spotCopy.title}
                        aria-pressed={isActive}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className={cn(
                          "hotspot-pulse absolute z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-condensed text-[0.66rem] tracking-[0.08em] backdrop-blur-md transition-colors duration-300 md:h-11 md:w-11",
                          isActive
                            ? "hotspot-pulse--active border-clay-light bg-clay-light text-ink"
                            : "border-cream/55 bg-ink/45 text-cream hover:bg-ink/70",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/15" />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 md:p-7">
                  <span className="font-condensed text-[0.64rem] uppercase tracking-[0.22em] text-cream/85">
                    {dict.breakdown.caption}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-ink/30 px-3 py-1.5 font-condensed text-[0.58rem] uppercase tracking-[0.18em] text-cream/80 backdrop-blur-md">
                    <Plus className="h-3 w-3" strokeWidth={1.8} />
                    {dict.breakdown.hint}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Панель с описанием выбранной точки */}
          <div className="breakdown-panel lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-[28px] border border-ink/12 bg-paper p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-condensed text-[0.66rem] uppercase tracking-[0.24em] text-clay">
                  {dict.breakdown.listLabel}
                </span>
                <span className="font-condensed text-[0.7rem] tracking-[0.2em] text-ink/45">
                  {counter}
                </span>
              </div>

              <div
                key={active}
                id="breakdown-detail"
                aria-live="polite"
                className="animate-fade-up mt-6"
              >
                <h3 className="font-display text-[clamp(2rem,3vw,2.7rem)] font-light leading-[0.95] tracking-[-0.02em]">
                  {activeCopy.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/65">{activeCopy.text}</p>
              </div>
            </div>

            <div
              className="mt-6 flex flex-col"
              role="group"
              aria-label={dict.breakdown.listLabel}
            >
              {hotspotIds.map((id, index) => {
                const isActive = id === active;
                const spotCopy = dict.breakdown.hotspots[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActive(id)}
                    aria-pressed={isActive}
                    className={cn(
                      "group flex items-center gap-4 border-t border-ink/12 py-4 text-left transition-colors duration-300",
                      index === hotspotIds.length - 1 && "border-b",
                      isActive ? "text-clay" : "text-ink/65 hover:text-ink",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border font-condensed text-[0.62rem] tracking-[0.08em] transition-colors duration-300",
                        isActive
                          ? "border-clay bg-clay text-cream"
                          : "border-ink/20 text-ink/45 group-hover:border-ink/40",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[1.5rem] leading-none md:text-[1.65rem]">
                      {spotCopy.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-auto h-1.5 w-1.5 rounded-full transition-colors duration-300",
                        isActive ? "bg-clay" : "bg-ink/15",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
