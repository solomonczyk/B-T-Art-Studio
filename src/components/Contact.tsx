"use client";

import { useRef, type ComponentType, type SVGProps } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { withUtm } from "@/lib/utm";
import { contactChannels, socialLinks } from "@/data/site";
import {
  InstagramIcon,
  MailIcon,
  TelegramIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./icons";
import { useI18n } from "./I18nProvider";
import { RotatingStamp } from "./RotatingStamp";

const channelIcons: Record<
  (typeof contactChannels)[number]["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  telegram: TelegramIcon,
  whatsapp: WhatsAppIcon,
  email: MailIcon,
};

const socialIcons: Record<
  (typeof socialLinks)[number]["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  youtube: YouTubeIcon,
  tiktok: TikTokIcon,
  instagram: InstagramIcon,
  telegram: TelegramIcon,
};

export function Contact() {
  const { dict } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.utils.toArray<HTMLElement>("[data-contact-intro]", section);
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

        const channels = gsap.utils.toArray<HTMLElement>("[data-contact-channel]", section);
        if (channels.length) {
          gsap.from(channels, {
            y: 38,
            autoAlpha: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: channels[0],
              start: "top 84%",
              once: true,
            },
          });
        }

        const card = section.querySelector<HTMLElement>(".contact-card");
        if (card) {
          gsap.from(card, {
            x: 60,
            y: 30,
            rotate: 1.4,
            autoAlpha: 0,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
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
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-paper py-24 text-ink md:py-32 xl:py-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="text-outline-ink absolute right-[-3vw] top-6 select-none font-display text-[22vw] italic leading-none opacity-60">
          05
        </div>
        <div className="absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-clay/10 blur-[130px]" />
      </div>

      <div className="wrap relative">
        {/* Заголовок */}
        <div data-contact-intro className="flex items-center gap-5">
          <span className="whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-clay">
            {dict.contact.label}
          </span>
          <span className="museum-rule text-ink" aria-hidden="true" />
          <span className="hidden whitespace-nowrap font-condensed text-[0.68rem] uppercase tracking-[0.24em] text-ink/40 sm:block">
            {dict.brand.name}
          </span>
        </div>

        <div className="mt-8 grid items-end gap-6 md:mt-10 lg:grid-cols-12 lg:gap-10">
          <h2
            data-contact-intro
            className="font-display text-[clamp(2.8rem,7.5vw,6.2rem)] font-light leading-[0.9] tracking-[-0.03em] lg:col-span-7"
          >
            {dict.contact.title}{" "}
            <span className="italic text-clay">{dict.contact.titleAccent}</span>
          </h2>
          <p
            data-contact-intro
            className="max-w-[26rem] text-[0.95rem] leading-relaxed text-ink/62 lg:col-span-4 lg:col-start-9 lg:justify-self-end"
          >
            {dict.contact.text}
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* Каналы связи */}
          <div className="border-b border-ink/12 lg:col-span-7">
            {contactChannels.map((channel) => {
              const Icon = channelIcons[channel.id];
              const copy = dict.contact.channels[channel.id];
              const external = channel.href.startsWith("http");

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  data-contact-channel
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-ink/12 py-6 md:gap-6 md:py-7"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 bg-bone text-clay transition-colors duration-500 group-hover:bg-clay group-hover:text-cream md:h-14 md:w-14">
                    <Icon className="h-5 w-5 md:h-6 md:w-6" />
                  </span>

                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-condensed text-[0.64rem] uppercase tracking-[0.22em] text-clay">
                      <span>{copy.label}</span>
                      <span className="h-px w-4 bg-ink/25" aria-hidden="true" />
                      <span className="text-ink/40">{copy.note}</span>
                    </span>
                    <span className="mt-2 block break-words font-display text-[clamp(1.4rem,3.4vw,2.9rem)] font-light leading-[1.05] tracking-[-0.01em] transition-colors duration-300 group-hover:text-clay">
                      {channel.handle}
                    </span>
                  </span>

                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                    <ArrowUpRight className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.6} />
                  </span>
                </a>
              );
            })}
          </div>

          {/* Карточка соцсетей */}
          <aside
            data-contact-intro
            className="contact-card relative overflow-hidden rounded-[30px] bg-ink p-7 text-cream md:p-9 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-clay/35 blur-[80px]"
            />
            <div
              aria-hidden="true"
              className="text-outline-cream pointer-events-none absolute -bottom-8 -left-6 select-none font-display text-[11rem] italic leading-none opacity-60"
            >
              05
            </div>
            <RotatingStamp
              text={dict.hero.stamp}
              className="absolute right-5 top-5 w-20 text-cream/70 md:right-7 md:top-7 md:w-24"
            />

            <div className="relative">
              <p className="font-condensed text-[0.66rem] uppercase tracking-[0.24em] text-clay-light">
                {dict.contact.label}
              </p>
              <h3 className="mt-4 max-w-[16rem] font-display text-[clamp(2rem,3.2vw,2.7rem)] font-light leading-[0.95]">
                {dict.contact.cardTitle}
              </h3>
              <p className="mt-3 max-w-[22rem] text-[0.92rem] leading-relaxed text-cream/60">
                {dict.contact.cardText}
              </p>

              <p className="mt-9 font-condensed text-[0.64rem] uppercase tracking-[0.24em] text-cream/40">
                {dict.contact.socialsLabel}
              </p>
              <div className="mt-2 flex flex-col">
                {socialLinks.map((social) => {
                  const socialCopy = dict.contact.socials[social.id];
                  const SocialIcon = socialIcons[social.id];
                  return (
                    <a
                      key={social.id}
                      href={withUtm(social.href, social.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 border-t border-cream/12 py-4 last:border-b"
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2.5">
                          <SocialIcon className="h-4 w-4 shrink-0 text-clay-light" />
                          <span className="block font-display text-[1.55rem] leading-none transition-colors duration-300 group-hover:text-clay-light">
                            {social.label}
                          </span>
                        </span>
                        <span className="mt-1.5 block truncate font-condensed text-[0.62rem] uppercase tracking-[0.18em] text-cream/45">
                          {social.handle} · {socialCopy.note}
                        </span>
                      </span>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/20 transition-all duration-500 group-hover:rotate-45 group-hover:bg-cream group-hover:text-ink">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
