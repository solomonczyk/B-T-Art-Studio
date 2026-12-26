import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;
let lockCount = 0;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToId(id: string, offset = -72) {
  const target = document.getElementById(id);
  if (!target) return;

  const effectiveOffset = id === "top" ? 0 : offset;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: effectiveOffset,
      duration: 1.5,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + effectiveOffset;
  window.scrollTo({
    top,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function lockScroll() {
  lockCount += 1;
  if (lockCount !== 1) return;
  lenisInstance?.stop();
  document.documentElement.classList.add("is-locked");
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount !== 0) return;
  lenisInstance?.start();
  document.documentElement.classList.remove("is-locked");
}
