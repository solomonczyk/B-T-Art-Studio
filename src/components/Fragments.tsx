"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { fragmentRows, worksBase, type FragmentItem } from "@/data/works";
import { useI18n } from "./I18nProvider";

const workById = new Map(worksBase.map((work) => [work.id, work]));

const ROW_DURATIONS = ["66s", "56s"];

function FragmentGroup({ items, duplicate = false }: { items: FragmentItem[]; duplicate?: boolean }) {
  const { dict } = useI18n();

  return (
    <div
      className="flex shrink-0 items-center gap-3 pr-3 md:gap-5 md:pr-5"
      aria-hidden={duplicate ? "true" : undefined}
    >
      {items.map(({ workId, imageIndex }) => {
        const work = workById.get(workId);
        if (!work) return null;
        const copy = dict.works[workId];
        const image = work.images[imageIndex] ?? work.images[0];
        const key = `${workId}-${imageIndex}`;
        return (
          <figure
            key={key}
            className="relative h-[150px] shrink-0 overflow-hidden rounded-[18px] bg-ink-soft sm:h-[190px] md:h-[220px] md:rounded-[24px] xl:h-[260px]"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              src={image.src}
              alt={duplicate ? "" : `${copy.kind} «${copy.title}»`}
              fill
              sizes="(min-width: 1280px) 360px, (min-width: 768px) 300px, 240px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-3 md:p-4">
              <span className="font-condensed text-[0.58rem] uppercase leading-relaxed tracking-[0.18em] text-cream/85 md:text-[0.62rem]">
                {work.number} · {copy.title}
              </span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function Fragments() {
  const { dict } = useI18n();

  return (
    <section
      aria-label={dict.fragments.aria}
      className="relative overflow-hidden bg-ink-soft py-20 text-cream md:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[26rem] w-[60rem] -translate-x-1/2 rounded-full bg-clay/15 blur-[140px]" />
      </div>

      <div className="wrap relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-[clamp(2.6rem,7vw,5.6rem)] font-light italic leading-[0.9] tracking-[-0.02em]">
          {dict.fragments.label}
        </h2>
        <p className="max-w-[24rem] font-condensed text-[0.66rem] uppercase leading-relaxed tracking-[0.22em] text-cream/45 md:text-right">
          {dict.fragments.aria}
        </p>
      </div>

      <div className="relative mt-10 flex flex-col gap-7 md:mt-14 md:gap-10">
        {fragmentRows.map((items, rowIndex) => (
          <div
            key={rowIndex}
            className={rowIndex === 0 ? "-rotate-[1.5deg] scale-[1.03]" : "rotate-[1.3deg] scale-[1.03]"}
          >
            <div className="fragments-row fragments-viewport overflow-hidden py-1">
              <div
                className={
                  rowIndex === 1
                    ? "fragments-track fragments-track--reverse"
                    : "fragments-track"
                }
                style={{ "--fragments-duration": ROW_DURATIONS[rowIndex] ?? "60s" } as CSSProperties}
              >
                <FragmentGroup items={items} />
                <FragmentGroup items={items} duplicate />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
