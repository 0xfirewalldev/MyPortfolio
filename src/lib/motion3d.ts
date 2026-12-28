import { animate, inView } from "motion";

export interface RevealOptions {
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
}

export interface HoverLiftOptions {
  y?: number;
}

const EASE_PRECISION: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarsePointer(): boolean {
  return window.matchMedia("(pointer: coarse)").matches;
}

/** Runs an immediate, crisp precision entrance animation once per element. */
export function animate3DNow(el: HTMLElement, opts: RevealOptions = {}) {
  if (prefersReducedMotion() || el.dataset.animated3d === "true") return;
  el.dataset.animated3d = "true";

  const {
    delay = 0,
    duration = 0.55,
    y = 18,
    x = 0,
    scale = 0.985,
  } = opts;

  animate(
    el,
    {
      opacity: [0, 1],
      y: [y, 0],
      x: [x, 0],
      scale: [scale, 1],
    },
    { delay, duration, ease: EASE_PRECISION }
  );
}

/** Reveals an element cleanly when it scrolls into view (once). */
export function reveal3D(el: HTMLElement, opts: RevealOptions = {}) {
  if (prefersReducedMotion() || el.dataset.reveal3dBound === "true") return;
  el.dataset.reveal3dBound = "true";

  inView(
    el,
    () => {
      animate3DNow(el, opts);
    },
    { margin: "-5% 0px" }
  );
}

/** Subtle tactile elevation on pointer hover without warping text. */
export function bindTilt3D(el: HTMLElement, opts: HoverLiftOptions = {}) {
  if (prefersReducedMotion() || isCoarsePointer() || el.dataset.tiltBound === "true") return;
  el.dataset.tiltBound = "true";

  const { y = -3 } = opts;

  el.addEventListener("pointerenter", () => {
    animate(el, { y }, { duration: 0.22, ease: EASE_PRECISION });
  });

  el.addEventListener("pointerleave", () => {
    animate(el, { y: 0 }, { duration: 0.3, ease: EASE_PRECISION });
  });
}

/** Animates a 3D card flip along the Y axis for flashcards. */
export function flip3D(innerEl: HTMLElement, flipped: boolean) {
  if (prefersReducedMotion()) return;
  animate(
    innerEl,
    { rotateY: flipped ? 180 : 0 },
    { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
  );
}
