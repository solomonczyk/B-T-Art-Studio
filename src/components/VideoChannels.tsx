"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { withUtm } from "@/lib/utm";
import { videoItems } from "@/data/site";
import { TikTokIcon, YouTubeIcon } from "./icons";
import { useI18n } from "./I18nProvider";

const youtubeItems = videoItems.filter((item) => item.platform === "youtube");
const tiktokItems = videoItems.filter((item) => item.platform === "tiktok");

const youtubeHref = withUtm(youtubeItems[0]?.href ?? "#", "youtube");
const tiktokHref = withUtm(tiktokItems[0]?.href ?? "#", "tiktok");

export function VideoChannels() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.utils.toArray<HTMLElement>("[data-video-intro]", section);
        if (intro.length) {
          gsap.from(intro, {
            y: 42,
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

        const cards = gsap.utils.toArray<HTMLElement>(".video-card", section);
        cards.forEach((card, index) => {
          gsap.from(card, {
            y: 76,
            autoAlpha: 0,
            rotate: index === 0 ? -1.6 : 1.8,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="video"
      ref={sectionRef}
      className="relative overflow-hidden bg-clay-deep py-24 text-cream md:py-32 xl:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(243,237,227,0.75) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="absolute -right-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-clay-light/20 blur-[120px]" />
        <div className="text-outline-cream absolute bottom-0 left-[-2vw] select-none font-display text-[24vw] italic leading-none opacity-50">
          04
        </div>
      </div>

      <div className="wrap relative">
        {/* Заголовок */}
        <div data-video-intro className="flex items-center gap-5">
          <span className="whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay-light">
            {dict.video.label}
          </span>
          <span className="museum-rule" aria-hidden="true" />
          <span className="hidden whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-cream/35 sm:block">
            {dict.brand.name}
          </span>
        </div>

        <div className="mt-8 grid items-end gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <h2
            data-video-intro
            className="font-display text-[clamp(2.8rem,7.5vw,6.4rem)] font-light leading-[0.9] tracking-[-0.03em] lg:col-span-7"
          >
            {dict.video.title}{" "}
            <span className="italic text-cream/80">{dict.video.titleAccent}</span>
          </h2>
          <p
            data-video-intro
            className="max-w-[28rem] text-[0.95rem] leading-relaxed text-cream/65 lg:col-span-4 lg:col-start-9 lg:justify-self-end"
          >
            {dict.video.description}
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 md:mt-16 lg:grid-cols-12 lg:gap-7">
          {/* YouTube */}
          <div
            data-video-intro
            className="video-card flex flex-col rounded-[28px] border border-cream/15 bg-ink/20 p-5 backdrop-blur-sm sm:p-7 md:rounded-[34px] lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-cream/10">
                  <YouTubeIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[1.6rem] leading-none">
                    {dict.video.youtubeLabel}
                  </p>
                  <p className="mt-1 font-condensed text-[0.62rem] uppercase tracking-[0.2em] text-cream/50">
                    {dict.video.youtubeNote}
                  </p>
                </div>
              </div>

              <a
                href={youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-cream py-2 pl-5 pr-2 text-[0.8rem] font-semibold tracking-[0.01em] text-ink transition-colors duration-300 hover:bg-paper"
              >
                {dict.video.youtubeCta}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-clay text-cream transition-transform duration-500 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </a>
            </div>

            <div className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
              {youtubeItems.map((item, index) => {
                const copy = dict.video.items[item.id];
                return (
                  <a
                    key={item.id}
                    href={withUtm(item.href, item.platform)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.ui.openVideo}: ${copy.title} — ${copy.meta}`}
                    className="group/video flex flex-col"
                  >
                    <div className="relative aspect-video overflow-hidden rounded-[20px] bg-ink/40">
                      <Image
                        src={item.poster}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 26vw, (min-width: 640px) 44vw, 88vw"
                        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/video:scale-[1.05]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
                      <span className="absolute left-4 top-4 font-condensed text-[0.62rem] uppercase tracking-[0.2em] text-cream/80">
                        0{index + 1}
                      </span>
                      <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cream/40 bg-ink/35 text-cream backdrop-blur-md transition-all duration-500 group-hover/video:scale-110 group-hover/video:bg-cream group-hover/video:text-ink">
                        <Play className="ml-0.5 h-5 w-5 fill-current" strokeWidth={1.5} />
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-start justify-between gap-3 border-t border-cream/15 pt-3">
                      <div>
                        <p className="font-display text-[1.35rem] leading-tight">{copy.title}</p>
                        <p className="mt-1 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-cream/45">
                          {copy.meta}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-cream/45 transition-all duration-300 group-hover/video:-translate-y-0.5 group-hover/video:translate-x-0.5 group-hover/video:text-cream"
                        strokeWidth={1.6}
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* TikTok */}
          <div
            data-video-intro
            className="video-card flex flex-col rounded-[28px] border border-cream/15 bg-ink/20 p-5 backdrop-blur-sm sm:p-7 md:rounded-[34px] lg:col-span-5 lg:mt-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-cream/10">
                  <TikTokIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[1.6rem] leading-none">
                    {dict.video.tiktokLabel}
                  </p>
                  <p className="mt-1 font-condensed text-[0.62rem] uppercase tracking-[0.2em] text-cream/50">
                    {dict.video.tiktokNote}
                  </p>
                </div>
              </div>

              <a
                href={tiktokHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-cream py-2 pl-5 pr-2 text-[0.8rem] font-semibold tracking-[0.01em] text-ink transition-colors duration-300 hover:bg-paper"
              >
                {dict.video.tiktokCta}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-clay text-cream transition-transform duration-500 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </span>
              </a>
            </div>

            <div className="mt-6 grid flex-1 grid-cols-2 gap-4">
              {tiktokItems.map((item, index) => {
                const copy = dict.video.items[item.id];
                return (
                  <a
                    key={item.id}
                    href={withUtm(item.href, item.platform)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dict.ui.openVideo}: ${copy.title} — ${copy.meta}`}
                    className="group/video flex flex-col"
                  >
                    <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-ink/40">
                      <Image
                        src={item.poster}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 42vw"
                        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/video:scale-[1.05]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
                      <span className="absolute left-3.5 top-3.5 font-condensed text-[0.6rem] uppercase tracking-[0.2em] text-cream/80">
                        0{index + 1}
                      </span>
                      <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cream/40 bg-ink/35 text-cream backdrop-blur-md transition-all duration-500 group-hover/video:scale-110 group-hover/video:bg-cream group-hover/video:text-ink">
                        <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={1.5} />
                      </span>
                    </div>

                    <div className="mt-3.5 flex-1 border-t border-cream/15 pt-3">
                      <p className="font-display text-[1.2rem] leading-tight">{copy.title}</p>
                      <p className="mt-1 font-condensed text-[0.58rem] uppercase tracking-[0.16em] text-cream/45">
                        {copy.meta}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
