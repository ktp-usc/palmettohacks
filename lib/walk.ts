import { create } from "zustand";

import { holdCenter } from "@/lib/walk-timeline";

// Stop 0 is the landing map; 1..5 are the shops along the street.
export const STOPS = [
  { id: "about", label: "About" },
  { id: "sponsors", label: "Sponsors" },
  { id: "organizer", label: "Organizer" },
  { id: "faq", label: "FAQ" },
  { id: "register", label: "Register" },
] as const;

type Walk = { stop: number; lift: number; trail: boolean; still: boolean; set: (w: Partial<Pick<Walk, "stop" | "lift" | "trail" | "still">>) => void };

// `lift` is how many px of footer are on screen, so the trail can sit above it.
export const useWalk = create<Walk>((set) => ({ stop: 0, lift: 0, trail: false, still: false, set }));

export const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

/** Set by a jump so the walk engine snaps to the destination instead of easing through every stop on the way. */
export const jump = { snap: false };

/** Page scroll (px) that rests in the middle of stop i on the pinned street. */
export function stopScrollTop(i: number) {
  const street = document.getElementById("street");
  if (!street) return 0;
  return street.getBoundingClientRect().top + window.scrollY + holdCenter(i) * window.innerHeight;
}

/** Jump straight to a stop (0 = landing map). Desktop scrolls the pinned street to the middle of that shop. */
export function goToStop(i: number) {
  jump.snap = true;
  if (i === 0) return window.scrollTo({ top: 0, behavior: "instant" });
  if (isDesktop()) return window.scrollTo({ top: stopScrollTop(i), behavior: "instant" });
  document.getElementById(STOPS[i - 1].id)?.scrollIntoView({ behavior: "instant" });
}
