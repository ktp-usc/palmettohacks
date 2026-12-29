"use client";

import { goToStop, STOPS, useWalk } from "@/lib/walk";
import { cn } from "@/lib/utils";

const POINTS = ["Start", ...STOPS.map((s) => s.label)];

/** Progress along the street. Fixed to the bottom of the screen from lg up, hidden on the landing map. */
export function StreetTrail() {
  const stop = useWalk((w) => w.stop);
  const lift = useWalk((w) => w.lift);
  const visible = useWalk((w) => w.trail);
  const last = POINTS.length - 1;

  return (
    <nav
      aria-label="Street trail"
      inert={!visible}
      style={{ transform: `translate(-50%, ${-lift}px)` }}
      className={cn(
        "fixed bottom-6 left-1/2 z-40 hidden h-[68px] w-[720px] rounded-[34px] bg-night-2/80 drop-shadow-[0_4px_5px_#1a08334d] transition-opacity duration-300 ease-strong walk:block",
        !visible && "pointer-events-none opacity-0",
      )}
    >
      <div className="absolute inset-x-[44px] top-0 h-full">
        <div className="absolute left-0 right-0 top-[21px] h-0.5 bg-cream/30" />
        <div
          className="absolute left-0 top-5 h-[3px] bg-mustard transition-[width] duration-300 ease-strong"
          style={{ width: `${(stop / last) * 100}%` }}
        />
        {POINTS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => goToStop(i)}
            aria-current={i === stop ? "step" : undefined}
            style={{ left: `${(i / last) * 100}%` }}
            className="absolute top-0 h-full w-[88px] -translate-x-1/2 cursor-pointer rounded-xl text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-mustard"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src={i === stop ? "/market/dot-active.svg" : i < stop ? "/market/dot-gate.svg" : "/market/dot.svg"}
              className="absolute left-1/2 top-[22px] -translate-x-1/2 -translate-y-1/2"
            />
            <span className={cn("absolute inset-x-0 top-10", i === stop ? "font-bold text-mustard" : "font-medium text-cream/80")}>
              {label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
