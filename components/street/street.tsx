import { StreetScene } from "./street-scene";
import { TOTAL } from "@/lib/walk-timeline";

/**
 * Tall scroll track on desktop with a pinned stage; a plain stack on small windows (the `stack` variant).
 * `hero` is the landing map: on desktop it is a layer of the stage that zooms into the street.
 */
export function Street({ hero, children }: { hero: React.ReactNode; children: React.ReactNode }) {
  return (
    <div
      id="street"
      style={{ ["--street-h" as string]: `${(TOTAL + 1) * 100}svh` }}
      className="relative bg-gradient-to-b from-night to-night-2 walk:h-(--street-h)"
    >
      <div className="walk:sticky walk:top-0 walk:h-svh walk:overflow-clip">
        {/* First, so Tab and screen readers meet the map before the stalls; z-10 keeps it in front of the street. */}
        <div data-walk="hero" className="walk:absolute walk:inset-0 walk:z-10 walk:origin-[50%_92%] walk:will-change-transform">
          {hero}
        </div>
        <StreetScene />
        <div data-walk="veil" aria-hidden className="pointer-events-none absolute inset-0 hidden bg-night opacity-0 will-change-[opacity] walk:block" />
        {children}
      </div>
    </div>
  );
}
