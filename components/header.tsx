"use client";

import { useEffect, useRef, useState } from "react";

import { RegisterLink } from "@/components/street/register-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { goToStop, STOPS, useWalk } from "@/lib/walk";

const navLinks = STOPS.slice(0, -1); // Register has its own button

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const stop = useWalk((w) => w.stop);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus(); // the focused menu link is about to disappear
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const go = (e: React.MouseEvent, i: number) => {
    e.preventDefault();
    setMenuOpen(false);
    goToStop(i);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between bg-night-2/95 px-4 min-[430px]:px-6 lg:px-12">
      <a
        href="#home"
        onClick={(e) => go(e, stop)}
        className="absolute -top-24 left-4 rounded-b-xl bg-cream px-5 py-3 font-display font-semibold text-plum outline-none focus:top-full focus-visible:ring-4 focus-visible:ring-mustard"
      >
        Skip to content
      </a>
      <a href="#" onClick={(e) => go(e, 0)} className="flex min-h-11 min-w-0 wrap-anywhere items-center gap-2 font-display text-[17px] font-bold text-cream min-[430px]:gap-2.5 min-[430px]:text-xl sm:text-2xl md:text-xl lg:text-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/market/logo-mark.svg" alt="" className="h-5 w-auto translate-y-[8.5%] min-[430px]:h-7" />
        PalmettoHacks
      </a>

      <nav aria-label="Main" className="hidden shrink-0 items-start gap-3 text-[15px] md:flex lg:gap-5 xl:gap-9 lg:text-base">
        {navLinks.map((link, i) => {
          const active = stop === i + 1;
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => go(e, i + 1)}
              aria-current={active ? "location" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 rounded py-2 font-medium outline-none focus-visible:ring-2 focus-visible:ring-mustard",
                active ? "text-mustard" : "text-cream",
              )}
            >
              {link.label}
              <span className={cn("h-[3px] w-full rounded-sm transition-colors", active ? "bg-mustard" : "bg-transparent")} />
            </a>
          );
        })}
      </nav>

      <div className="flex shrink-0 items-center gap-1 min-[430px]:gap-3">
        <Button asChild variant="market" size="marketSm" className="max-[374px]:px-3" onClickCapture={() => setMenuOpen(false)}>
          <RegisterLink>
            Register
          </RegisterLink>
        </Button>
        <button
          ref={menuButton}
          className="grid size-11 place-items-center rounded text-cream md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full flex max-h-[calc(100svh-72px)] flex-col overflow-y-auto gap-1 bg-night-2 p-4 md:hidden">
          {navLinks.map((link, i) => (
            <a key={link.id} href={`#${link.id}`} onClick={(e) => go(e, i + 1)} className="rounded-lg px-3 py-3 font-medium text-cream hover:bg-cream/10">
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
