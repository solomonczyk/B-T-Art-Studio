"use client";

import type { CSSProperties } from "react";
import { StarMark } from "./icons";
import { useI18n } from "./I18nProvider";

export function Ticker() {
  const { dict } = useI18n();
  const items = dict.ticker;

  return (
    <div aria-hidden="true" className="relative z-30 overflow-x-clip">
      <div className="-mx-[3vw] -mt-5 -rotate-[1.8deg] overflow-hidden border-y border-ink/15 bg-clay py-4 text-cream md:-mt-7 md:py-5">
        <div className="marquee-track" style={{ "--marquee-duration": "40s" } as CSSProperties}>
          {[0, 1].map((groupIndex) => (
            <div key={groupIndex} className="marquee-group">
              {items.map((item) => (
                <span key={`${groupIndex}-${item}`} className="flex items-center">
                  <span className="whitespace-nowrap px-5 font-display text-[1.7rem] font-light italic leading-none md:px-8 md:text-[2.5rem]">
                    {item}
                  </span>
                  <StarMark className="h-4 w-4 shrink-0 text-cream/60 md:h-5 md:w-5" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
