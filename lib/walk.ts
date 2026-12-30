import { create } from "zustand";

import { holdCenter } from "@/lib/walk-timeline";

// Stop 0 is the landing map; the rest are the shops, in walking order, along the street.
export const STOPS = [
  { id: "about", label: "About" },
  { id: "sponsors", label: "Sponsors" },
  { id: "tracks", label: "Tracks" },
  { id: "schedule", label: "Schedule" },
  { id: "organizer", label: "Organizer" },
  { id: "faq", label: "FAQ" },
  { id: "register", label: "Register" },
] as const;

type Walk = { stop: number; lift: number; trail: boolean; set: (w: Partial<Pick<Walk, "stop" | "lift" | "trail">>) => void };

// `lift` is how many px of footer are on screen, so the trail can sit above it.
export const useWalk = create<Walk>((set) => ({ stop: 0, lift: 0, trail: false, set }));

/** True while the 3D street is on. Same condition as the `walk` variant in globals.css. */
export const isDesktop = () => window.matchMedia("(min-width: 768px) and (min-height: 600px)").matches;

/** Set by a jump so the walk engine glides straight to the destination instead of walking past every stop on the way. */
export const jump = {
  pending: false,
  /** Finds what to focus on arrival. The engine calls it once the stop is visible: hidden elements cannot take focus. */
  focus: null as (() => HTMLElement | null) | null,
};

/** The links and buttons in a stop that Tab can reach, in order. */
export const controls = (root: Element) => [...root.querySelectorAll<HTMLElement>("a[href], button, [data-window][tabindex='0']")].filter((el) => el.getClientRects().length);

/** Page scroll (px) that rests in the middle of stop i on the pinned street. */
export function stopScrollTop(i: number) {
  const street = document.getElementById("street");
  if (!street) return 0;
  return street.getBoundingClientRect().top + window.scrollY + holdCenter(i) * window.innerHeight;
}

/**
 * Go to a stop (0 = landing map). On the street the page scrolls at once and the walk engine animates the camera there.
 * Focus goes along, to the stop's title, or to its last control (`atEnd`) when Shift+Tab walks backwards.
 */
export function goToStop(i: number, atEnd = false) {
  const arrive = () => {
    const root = document.querySelector(i === 0 ? "[data-walk=hero]" : `[data-panel="${i}"]`);
    return (atEnd && root && controls(root).at(-1)) || document.getElementById(`${i === 0 ? "home" : STOPS[i - 1].id}-title`);
  };
  if (isDesktop()) {
    const top = i === 0 ? 0 : Math.round(stopScrollTop(i));
    if (Math.abs(top - window.scrollY) < 1) return arrive()?.focus({ preventScroll: true }); // already there: no scroll event would clear `pending`
    jump.pending = true;
    jump.focus = arrive;
    return window.scrollTo({ top, behavior: "instant" });
  }
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  arrive()?.focus({ preventScroll: true });
  if (i === 0) return window.scrollTo({ top: 0, behavior });
  document.getElementById(STOPS[i - 1].id)?.scrollIntoView({ behavior });
}
