"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useI18n } from "./I18nProvider";
import { RotatingStamp } from "./RotatingStamp";

export function Hero() {
  const { dict, locale } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = gsap.utils.toArray<HTMLElement>(".hero-line", section);
        const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", section);

        const intro = gsap.timeline({ defaults: { ease: "power4.out" } });

        intro
          .fromTo(
            lines,
            { yPercent: 118, rotate: 3 },
            { yPercent: 0, rotate: 0, duration: 1.35, stagger: 0.12 },
            0.08,
          )
          .fromTo(
            imageWrapRef.current,
            { yPercent: 24, scale: 1.3 },
            { yPercent: 0, scale: 1.06, duration: 1.8, ease: "expo.out" },
            0.14,
          )
          .fromTo(
            tiltRef.current,
            { y: 46, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1.3 },
            0.16,
          )
          .fromTo(
            fades,
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 },
            0.42,
          )
          .fromTo(
            stampRef.current,
            { scale: 0, rotate: -80, autoAlpha: 0 },
            { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.1, ease: "back.out(1.5)" },
            0.85,
          );

        const scrollTrigger = {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        } as const;

        gsap.to(parallaxRef.current, { yPercent: 11, scale: 0.95, ease: "none", scrollTrigger });
        gsap.to(copyRef.current, { yPercent: -9, autoAlpha: 0.3, ease: "none", scrollTrigger });
        gsap.to(glowRef.current, { yPercent: 16, ease: "none", scrollTrigger });

        const finePointer =
          window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!finePointer || !tiltRef.current || !imageWrapRef.current) return;

        const rotX = gsap.quickTo(tiltRef.current, "rotateX", { duration: 0.7, ease: "power3.out" });
        const rotY = gsap.quickTo(tiltRef.current, "rotateY", { duration: 0.7, ease: "power3.out" });
        const imgX = gsap.quickTo(imageWrapRef.current, "x", { duration: 0.9, ease: "power3.out" });
        const imgY = gsap.quickTo(imageWrapRef.current, "y", { duration: 0.9, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          rotY(px * 7);
          rotX(-py * 6);
          imgX(px * -20);
          imgY(py * -16);
        };
        const onLeave = () => {
          rotX(0);
          rotY(0);
          imgX(0);
          imgY(0);
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);

        return () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      data-locale={locale}
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-cream"
    >
      {/* Фон */}
      <div ref={glowRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(190,120,82,0.34),transparent_56%),radial-gradient(ellipse_at_14%_86%,rgba(107,110,82,0.2),transparent_52%)]" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0, transparent calc(100% / 6 - 1px), rgba(243,237,227,0.07) calc(100% / 6 - 1px), rgba(243,237,227,0.07) calc(100% / 6))",
          }}
        />
        <div className="absolute -left-[8vw] top-[30vh] select-none font-condensed text-[46vw] leading-none text-cream/[0.028]">
          01
        </div>
        <div className="absolute right-[4vw] top-[16vh] hidden h-40 w-px bg-gradient-to-b from-transparent via-cream/25 to-transparent lg:block" />
      </div>

      <div className="wrap relative z-10 grid min-h-[100svh] grid-cols-1 items-center gap-12 pb-24 pt-28 md:pb-28 md:pt-32 lg:grid-cols-12 lg:gap-4 lg:pb-28 lg:pt-24">
        {/* Текст */}
        <div ref={copyRef} className="relative z-20 lg:col-span-7">
          <p
            data-hero-fade
            className="flex items-center gap-3 font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-cream/60 md:text-[0.72rem]"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-clay-light" />
            {dict.hero.eyebrow}
          </p>

          <h1 className="hero-title mt-6 md:mt-8" data-locale={locale}>
            <span className="hero-line-mask">
              <span className="hero-line">{dict.hero.titleTop}</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line italic text-clay-light">{dict.hero.titleAccent}</span>
            </span>
          </h1>

          <div className="mt-7 grid gap-7 md:mt-10 md:grid-cols-[minmax(0,27rem)_auto] md:items-end md:gap-10 xl:gap-14">
            <p data-hero-fade className="max-w-[31rem] text-[0.98rem] leading-relaxed text-cream/70 md:text-[1.05rem]">
              {dict.hero.lead}
            </p>

            <div data-hero-fade className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#gallery"
                className="group inline-flex items-center gap-3 rounded-full bg-cream py-2 pl-5 pr-2 text-[0.82rem] font-semibold tracking-[0.01em] text-ink transition-colors duration-300 hover:bg-paper"
              >
                {dict.hero.ctaGallery}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-clay text-cream transition-transform duration-500 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </a>
              <a
                href="#video"
                className="group inline-flex items-center gap-2 py-2 text-[0.82rem] font-medium tracking-[0.01em] text-cream/80 transition-colors hover:text-cream"
              >
                <span className="border-b border-cream/30 pb-1 transition-colors group-hover:border-cream">
                  {dict.hero.ctaVideo}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div
            data-hero-fade
            className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-cream/12 pt-5 md:mt-12"
          >
            {dict.hero.meta.map((item, index) => (
              <span
                key={item}
                className="flex items-center gap-2 font-condensed text-[0.68rem] uppercase tracking-[0.2em] text-cream/50"
              >
                <span className="text-clay-light">0{index + 1}</span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Визуал */}
        <div className="relative z-10 mx-auto w-full max-w-[23rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none lg:justify-self-end">
          <div ref={parallaxRef} className="relative [perspective:1400px] lg:pr-[2.5vw]">
            <div
              aria-hidden="true"
              className="absolute -right-2 top-8 hidden h-[82%] w-[84%] rounded-t-[999px] rounded-b-[30px] border border-cream/15 lg:block"
            />
            <div
              ref={tiltRef}
              className="relative ml-auto w-[86%] [transform-style:preserve-3d] sm:w-[76%] lg:w-[86%] xl:w-[82%]"
            >
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[26px] border border-cream/15 bg-ink-soft shadow-[0_50px_90px_-30px_rgba(0,0,0,0.75)] [aspect-ratio:1200/1350]">
                <div ref={imageWrapRef} className="absolute inset-0">
                  <Image
                    src="/works/emotion/01-interior.webp"
                    alt={dict.works.emotion.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 86vw"
                    className="object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-ink/10" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <span className="max-w-[75%] font-condensed text-[0.64rem] uppercase leading-relaxed tracking-[0.18em] text-cream/80">
                    {dict.hero.featuredLabel}
                  </span>
                  <span className="mb-1 h-2 w-2 shrink-0 rounded-full bg-clay-light shadow-[0_0_22px_5px_rgba(220,146,114,0.6)]" />
                </div>
              </div>
            </div>

            <div
              ref={stampRef}
              className="absolute -bottom-8 left-0 z-20 w-24 text-cream md:w-28 lg:-left-7 lg:bottom-10 lg:w-32 xl:w-36"
            >
              <RotatingStamp text={dict.hero.stamp} />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden pb-6 lg:block">
        <div className="wrap flex items-center justify-between">
          <a
            href="#manifest"
            className="pointer-events-auto flex items-center gap-3 font-condensed text-[0.64rem] uppercase tracking-[0.24em] text-cream/55 transition-colors hover:text-cream"
          >
            <span className="scroll-line" aria-hidden="true" />
            {dict.ui.scroll}
          </a>
          <span className="font-condensed text-[0.64rem] uppercase tracking-[0.24em] text-cream/35">
            2026
          </span>
        </div>
      </div>
    </section>
  );
}
