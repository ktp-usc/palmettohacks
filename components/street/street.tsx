import { StreetScene } from "./street-scene";
import { TOTAL } from "@/lib/walk-timeline";

/**
 * Tall scroll track on desktop with a pinned stage; a plain stack below lg.
 * `hero` is the landing map: on desktop it is a layer of the stage that zooms into the street.
 */
export function Street({ hero, children }: { hero: React.ReactNode; children: React.ReactNode }) {
  return (
    <div
      id="street"
      style={{ ["--street-h" as string]: `${(TOTAL + 1) * 100}svh` }}
      className="relative bg-gradient-to-b from-night to-night-2 md:h-(--street-h)"
    >
      <div className="max-md:flex max-md:flex-col md:sticky md:top-0 md:h-svh md:overflow-hidden">
        <StreetScene />
        <div data-walk="veil" aria-hidden className="pointer-events-none absolute inset-0 hidden bg-night opacity-0 will-change-[opacity] md:block" />
        {children}
        <div data-walk="hero" className="max-md:order-first md:absolute md:inset-0 md:origin-[50%_92%] md:will-change-transform">
          {hero}
        </div>
      </div>
    </div>
  );
}
