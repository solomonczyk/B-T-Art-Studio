"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import type { WorkBase, WorkId } from "@/data/works";
import { useI18n } from "./I18nProvider";

export function ArtworkModal({
  work,
  works,
  onSelect,
  onClose,
}: {
  work: WorkBase;
  works: WorkBase[];
  onSelect: (id: WorkId) => void;
  onClose: () => void;
}) {
  const { dict } = useI18n();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  /* Активное фото привязано к id работы: при перелистывании работ галерея начинается с обложки */
  const [imageState, setImageState] = useState<{ workId: WorkId; index: number }>({
    workId: work.id,
    index: 0,
  });
  const images = work.images;
  const hasGallery = images.length > 1;
  const rawIndex = imageState.workId === work.id ? imageState.index : 0;
  const activeImage = Math.min(Math.max(rawIndex, 0), images.length - 1);
  const image = images[activeImage];

  const setImage = useCallback(
    (index: number) => setImageState({ workId: work.id, index }),
    [work.id],
  );

  const goImagePrev = useCallback(() => {
    setImageState({
      workId: work.id,
      index: (activeImage - 1 + images.length) % images.length,
    });
  }, [activeImage, images.length, work.id]);

  const goImageNext = useCallback(() => {
    setImageState({
      workId: work.id,
      index: (activeImage + 1) % images.length,
    });
  }, [activeImage, images.length, work.id]);

  const index = works.findIndex((item) => item.id === work.id);
  const safeIndex = index < 0 ? 0 : index;
  const prev = works.length > 1 ? works[(safeIndex - 1 + works.length) % works.length] : null;
  const next = works.length > 1 ? works[(safeIndex + 1) % works.length] : null;

  const copy = dict.works[work.id];
  const category = dict.categories[work.category];
  const copyPrev = prev ? dict.works[prev.id] : null;
  const copyNext = next ? dict.works[next.id] : null;

  const goPrev = useCallback(() => {
    if (prev) onSelect(prev.id);
  }, [prev, onSelect]);

  const goNext = useCallback(() => {
    if (next) onSelect(next.id);
  }, [next, onSelect]);

  /* Блокировка скролла, фокус и его возврат после закрытия */
  useEffect(() => {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockScroll();
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);

    return () => {
      window.clearTimeout(focusTimer);
      unlockScroll();
      const opener = openerRef.current;
      if (opener && document.contains(opener)) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  /* Клавиатура: Esc, стрелки (сначала фото, затем работы), удержание фокуса внутри окна */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (hasGallery) goImagePrev();
        else goPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        if (hasGallery) goImageNext();
        else goNext();
        return;
      }
      if (event.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !panel.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goImageNext, goImagePrev, goNext, goPrev, hasGallery, onClose]);

  /* При перелистывании возвращаем панель описания наверх */
  useEffect(() => {
    detailsRef.current?.scrollTo({ top: 0 });
  }, [work.id]);

  const rows = [
    { label: dict.gallery.modal.size, value: copy.size },
    { label: dict.gallery.modal.materials, value: copy.materials },
    { label: dict.gallery.modal.genre, value: copy.genre },
    { label: dict.gallery.modal.year, value: work.year },
    { label: dict.gallery.modal.category, value: category.label },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        aria-hidden="true"
        className="animate-fade-in pointer-events-none absolute inset-0 bg-ink/80 backdrop-blur-md"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-modal-in relative z-10 flex max-h-[94svh] w-full max-w-[1340px] flex-col overflow-hidden rounded-t-[28px] bg-bone text-ink shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)] sm:max-h-[90svh] sm:rounded-[30px] md:h-[min(84svh,880px)] md:flex-row"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={dict.ui.close}
          className="absolute right-4 top-4 z-30 grid h-11 w-11 place-items-center rounded-full border border-cream/25 bg-ink/55 text-cream backdrop-blur-md transition-colors duration-300 hover:bg-clay focus-visible:outline-cream md:right-5 md:top-5"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>

        {/* Галерея работы */}
        <div className="flex shrink-0 flex-col overflow-hidden bg-ink-soft md:h-full md:w-[55%]">
          <div className="relative h-[32svh] min-h-[220px] flex-1 sm:h-[38svh] md:h-auto md:min-h-0">
            <Image
              key={`${work.id}-${activeImage}`}
              src={image.src}
              alt={
                activeImage === 0
                  ? copy.alt
                  : `${copy.title} — ${dict.ui.photos} ${activeImage + 1}`
              }
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="animate-fade-in object-contain"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/20" />

            {hasGallery ? (
              <>
                <span className="absolute left-4 top-5 z-20 rounded-full border border-cream/25 bg-ink/40 px-3 py-1.5 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-cream backdrop-blur-md md:left-5 md:top-5">
                  {String(activeImage + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={goImagePrev}
                  aria-label={dict.ui.prevImage}
                  className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/25 bg-ink/45 text-cream backdrop-blur-md transition-colors duration-300 hover:border-clay-light hover:bg-clay focus-visible:outline-cream md:left-4 md:h-11 md:w-11"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.7} />
                </button>
                <button
                  type="button"
                  onClick={goImageNext}
                  aria-label={dict.ui.nextImage}
                  className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/25 bg-ink/45 text-cream backdrop-blur-md transition-colors duration-300 hover:border-clay-light hover:bg-clay focus-visible:outline-cream md:right-4 md:h-11 md:w-11"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.7} />
                </button>
              </>
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 pr-16 md:p-7">
              <div>
                <span className="font-condensed text-[0.64rem] uppercase tracking-[0.24em] text-clay-light">
                  {work.number} · {copy.kind}
                </span>
                <p className="mt-1 font-display text-[1.6rem] font-light leading-none text-cream md:text-[2rem]">
                  {copy.title}
                </p>
              </div>
              <span className="hidden rounded-full border border-cream/25 bg-ink/30 px-3 py-1.5 font-condensed text-[0.6rem] uppercase tracking-[0.18em] text-cream backdrop-blur-md sm:inline-block">
                {category.label}
              </span>
            </div>
          </div>

          {hasGallery ? (
            <div
              className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto border-t border-cream/10 bg-ink p-3 md:p-3.5"
              role="group"
              aria-label={`${copy.title} — ${dict.ui.photos}`}
            >
              {images.map((thumb, i) => (
                <button
                  key={thumb.src}
                  type="button"
                  onClick={() => setImage(i)}
                  aria-label={`${copy.title} — ${dict.ui.photos} ${i + 1}`}
                  aria-current={i === activeImage ? "true" : undefined}
                  className={cn(
                    "relative h-14 w-16 shrink-0 overflow-hidden rounded-[10px] border transition-all duration-300 md:h-16 md:w-20",
                    i === activeImage
                      ? "border-clay-light opacity-100"
                      : "border-cream/10 opacity-55 hover:opacity-90",
                  )}
                >
                  <Image src={thumb.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Описание и паспорт работы */}
        <div
          ref={detailsRef}
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 md:w-[45%] md:p-10"
        >
          <div key={work.id} className="animate-fade-up">
            <p className="font-condensed text-[0.66rem] uppercase tracking-[0.24em] text-clay">
              {work.number} — {copy.kind}
            </p>
            <h2
              id={titleId}
              className="mt-3 font-display text-[clamp(2.3rem,4.4vw,3.4rem)] font-light leading-[0.92] tracking-[-0.02em]"
            >
              {copy.title}
            </h2>

            <div className="mt-7">
              <p className="font-condensed text-[0.64rem] uppercase tracking-[0.24em] text-ink/45">
                {dict.gallery.modal.passport}
              </p>
              <div className="mt-4 grid gap-5">
                {copy.passport.map((section, i) => (
                  <section key={section.title} className="border-t border-ink/12 pt-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-condensed text-[0.62rem] tracking-[0.16em] text-ink/35">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-condensed text-[0.66rem] uppercase tracking-[0.22em] text-clay">
                        {section.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink/70">
                      {section.text}
                    </p>
                  </section>
                ))}
              </div>
            </div>

            <dl className="mt-8 border-t border-ink/12">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[minmax(0,6.4rem)_1fr] gap-4 border-b border-ink/12 py-3.5 sm:grid-cols-[minmax(0,8.5rem)_1fr]"
                >
                  <dt className="font-condensed text-[0.64rem] uppercase tracking-[0.2em] text-ink/45">
                    {row.label}
                  </dt>
                  <dd className="text-[0.9rem] leading-relaxed text-ink/80">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <h3 className="font-condensed text-[0.66rem] uppercase tracking-[0.24em] text-clay">
                {dict.gallery.modal.components}
              </h3>
              <ol className="mt-3 grid gap-2.5">
                {copy.components.map((component, i) => (
                  <li
                    key={component}
                    className="flex items-baseline gap-3 text-[0.92rem] leading-snug text-ink/78"
                  >
                    <span className="font-condensed text-[0.64rem] tracking-[0.16em] text-ink/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {component}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Перелистывание работ */}
          <div className="mt-9 flex items-center justify-between gap-3 border-t border-ink/12 pt-5">
            <button
              type="button"
              onClick={goPrev}
              disabled={!prev}
              className="group flex min-w-0 items-center gap-3 text-left disabled:pointer-events-none disabled:opacity-30"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                <ChevronLeft className="h-4 w-4" strokeWidth={1.7} />
              </span>
              <span className="min-w-0">
                <span className="block font-condensed text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
                  {dict.ui.prev}
                </span>
                <span className="block truncate font-display text-[1.05rem] leading-tight">
                  {copyPrev?.title ?? "—"}
                </span>
              </span>
            </button>

            <span className="shrink-0 font-condensed text-[0.66rem] tracking-[0.18em] text-ink/45">
              {String(safeIndex + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={!next}
              className="group flex min-w-0 items-center justify-end gap-3 text-right disabled:pointer-events-none disabled:opacity-30"
            >
              <span className="min-w-0">
                <span className="block font-condensed text-[0.6rem] uppercase tracking-[0.2em] text-ink/40">
                  {dict.ui.next}
                </span>
                <span className="block truncate font-display text-[1.05rem] leading-tight">
                  {copyNext?.title ?? "—"}
                </span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                <ChevronRight className="h-4 w-4" strokeWidth={1.7} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
