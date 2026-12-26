"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

export function Manifest() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  const words = useMemo(() => {
    const tokens: { word: string; accent: boolean }[] = [];
    let pendingPrefix = "";

    dict.manifest.statement
      .split(/(\*[^*]+\*)/g)
      .filter(Boolean)
      .forEach((chunk) => {
        const accent = chunk.startsWith("*") && chunk.endsWith("*");
        const text = accent ? chunk.slice(1, -1) : chunk;
        const parts = text.split(/\s+/).filter(Boolean);

        parts.forEach((part, index) => {
          const isFirst = index === 0;
          const isLast = index === parts.length - 1;

          if (isFirst && /^[.,;:!?…)»”"\]]+$/.test(part) && tokens.length > 0) {
            tokens[tokens.length - 1].word += part;
            return;
          }

          if (isLast && /^[(«„"[]+$/.test(part)) {
            pendingPrefix += part;
            return;
          }

          tokens.push({ word: pendingPrefix + part, accent });
          pendingPrefix = "";
        });
      });

    if (pendingPrefix && tokens.length > 0) {
      tokens[tokens.length - 1].word += pendingPrefix;
    }

    return tokens;
  }, [dict.manifest.statement]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wordEls = gsap.utils.toArray<HTMLElement>(".manifest-word", sectionRef.current);
        if (wordEls.length && statementRef.current) {
          gsap.fromTo(
            wordEls,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: {
                trigger: statementRef.current,
                start: "top 78%",
                end: "bottom 58%",
                scrub: 0.5,
              },
            },
          );
        }

        const cols = gsap.utils.toArray<HTMLElement>(".manifest-col", sectionRef.current);
        if (cols.length) {
          gsap.from(cols, {
            y: 52,
            autoAlpha: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: columnsRef.current,
              start: "top 86%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="manifest"
      ref={sectionRef}
      className="relative overflow-hidden bg-bone py-24 text-ink md:py-32 xl:py-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="text-outline-ink absolute -right-10 top-10 select-none font-display text-[26vw] italic leading-none opacity-70">
          00
        </div>
      </div>

      <div className="wrap relative">
        <div className="flex items-center gap-5">
          <span className="whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay">
            {dict.manifest.label}
          </span>
          <span className="museum-rule text-ink" aria-hidden="true" />
          <span className="hidden whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-ink/40 sm:block">
            {dict.brand.name}
          </span>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <p
            ref={statementRef}
            className="font-display text-[clamp(2.05rem,4.8vw,4.9rem)] font-light leading-[1.06] tracking-[-0.02em] lg:col-span-9"
          >
            {words.map((item, index) => (
              <span key={`${item.word}-${index}`}>
                <span className={cn("manifest-word", item.accent && "manifest-accent")}>{item.word}</span>
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          <div className="flex flex-col justify-end lg:col-span-3">
            <p className="border-l border-ink/15 pl-5 text-[0.96rem] leading-relaxed text-ink/65">
              {dict.manifest.note}
            </p>
          </div>
        </div>

        <div
          ref={columnsRef}
          className="mt-16 grid gap-px overflow-hidden rounded-[26px] border border-ink/12 bg-ink/12 md:mt-24 md:grid-cols-3"
        >
          {dict.manifest.columns.map((column, index) => (
            <div
              key={column.title}
              className="manifest-col group relative bg-bone p-6 transition-colors duration-500 hover:bg-paper md:p-8 xl:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay">
                  0{index + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-ink/20 transition-colors duration-500 group-hover:bg-clay" />
              </div>
              <h3 className="mt-8 font-display text-[2rem] font-normal leading-none md:mt-10 md:text-[2.25rem]">
                {column.title}
              </h3>
              <p className="mt-4 max-w-sm text-[0.94rem] leading-relaxed text-ink/62">
                {column.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
