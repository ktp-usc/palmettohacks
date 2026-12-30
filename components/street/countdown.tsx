"use client";

import { useEffect, useState } from "react";

import { eventStart } from "@/lib/site";
import { cn } from "@/lib/utils";

const pad = (n: number) => String(n).padStart(2, "0");

/** Live countdown to the event. Renders dashes until mounted so server and client markup agree. */
export function Countdown({ size = "lg", className }: { size?: "lg" | "md"; className?: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(eventStart.getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left !== null && left <= 0) {
    return <p className={cn("font-display text-2xl font-bold", className)}>Doors are open!</p>;
  }
  const parts = [
    ["Days", left === null ? "--" : String(Math.floor(left / 86400000))],
    ["Hours", left === null ? "--" : pad(Math.floor((left / 3600000) % 24))],
    ["Minutes", left === null ? "--" : pad(Math.floor((left / 60000) % 60))],
  ];

  return (
    <div role="timer" aria-label="Time until doors open" className={cn("flex gap-2 min-[375px]:gap-3", className)}>
      {parts.map(([label, value]) => (
        <div
          key={label}
          className={cn(
            "min-w-0 flex-1 rounded-2xl bg-cream text-center text-plum drop-shadow-[0_4px_4px_#1a08334d]",
            size === "lg" ? "max-w-[102px] py-3" : "max-w-[94px] py-2.5 md:min-w-[94px]",
          )}
        >
          <div className={cn("font-display font-bold leading-none", size === "lg" ? "text-[46px]" : "text-[34px] min-[375px]:text-[44px]")}>{value}</div>
          <div className="mt-2 text-xs font-semibold min-[375px]:text-sm text-plum/75">{label}</div>
        </div>
      ))}
    </div>
  );
}
