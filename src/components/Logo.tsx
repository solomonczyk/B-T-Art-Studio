"use client";

import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { useI18n } from "./I18nProvider";

export function Logo({
  className,
  showTagline = true,
  onClick,
}: {
  className?: string;
  showTagline?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { dict } = useI18n();

  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${dict.brand.name} — ${dict.brand.tagline}`}
      className={cn("group inline-flex items-center gap-3 text-current", className)}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 transition-transform duration-700 ease-out group-hover:rotate-90 md:h-9 md:w-9"
      >
        <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M20 2a18 18 0 0 1 18 18H20V2Z" fill="var(--color-clay)" />
        <circle cx="20" cy="20" r="3.4" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.5rem] font-medium tracking-[-0.01em] md:text-[1.65rem]">
          {dict.brand.name}
        </span>
        {showTagline ? (
          <span className="mt-1 font-condensed text-[0.58rem] uppercase tracking-[0.24em] opacity-60">
            {dict.brand.tagline}
          </span>
        ) : null}
      </span>
    </a>
  );
}
