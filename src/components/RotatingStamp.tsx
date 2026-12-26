"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import { StarMark } from "./icons";

export function RotatingStamp({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const pathId = useId().replace(/:/g, "");

  return (
    <div className={cn("pointer-events-none relative aspect-square select-none", className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="stamp-spin h-full w-full overflow-visible">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
            fill="none"
          />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.28" />
        <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="2 5" />
        <text
          fill="currentColor"
          fontSize="13.5"
          fontFamily="var(--font-condensed), sans-serif"
          fontWeight="400"
          letterSpacing="2.2"
        >
          <textPath href={`#${pathId}`} startOffset="0" textLength="463" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <StarMark className="h-[22%] w-[22%]" />
      </span>
    </div>
  );
}
