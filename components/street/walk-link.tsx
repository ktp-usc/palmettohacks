"use client";

import { STOPS, goToStop } from "@/lib/walk";

/** An in-page link to a stop that scrolls the pinned street on desktop. */
export function WalkLink({ stop, children, ...props }: { stop: number } & Omit<React.ComponentProps<"a">, "href" | "onClick">) {
  return (
    <a
      {...props}
      href={stop === 0 ? "#home" : `#${STOPS[stop - 1].id}`}
      onClick={(e) => {
        e.preventDefault();
        goToStop(stop);
      }}
    >
      {children}
    </a>
  );
}
