"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";
import { ShopFront } from "@/components/ui/shop-front";
import { contactEmail } from "@/lib/site";

// Boyd Innovation Center is the only 2027 sponsor so far, and not a presenting sponsor yet (reqs.md). Its description
// copy has not been supplied, so the shop says only what is confirmed.
const bic = { name: "Boyd Innovation Center", href: "https://boydinnovation.org", logo: "/logos/biclogo.png" };

/* eslint-disable @next/next/no-img-element */
export default function SponsorsSection() {
  const [inside, setInside] = useState(false);
  const stepInside = useRef<HTMLButtonElement>(null);

  // The pressed button disappears with its view, so move keyboard and screen reader focus into the new one.
  const go = (to: boolean) => {
    flushSync(() => setInside(to));
    (to ? document.getElementById("sponsors-title") : stepInside.current)?.focus();
  };

  if (inside) {
    return (
      <ShopFront tone="sponsors" title={bic.name} titleId="sponsors-title" windowClassName="flex flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-10">
          <div>
            <div className="flex h-[130px] items-center justify-center rounded-xl bg-plum p-5">
              <img src={bic.logo} alt={bic.name} className="max-h-full max-w-full object-contain" />
            </div>
            <span className="mt-5 inline-block rounded-full bg-mustard px-3 py-[5px] text-sm font-bold">Sponsor</span>
          </div>
          <div>
            <p className="text-[19px] leading-[30px]">Boyd Innovation Center is a sponsor of PalmettoHacks 2027.</p>
            <Button asChild variant="marketDark" size="market" className="mt-6 w-fit py-3 text-[17px]">
              <a href={bic.href} target="_blank" rel="noreferrer">
                Visit boydinnovation.org
              </a>
            </Button>
          </div>
        </div>
        <Button variant="marketOutlineDark" size="market" className="mt-auto w-fit py-[11px] text-[17px]" onClick={() => go(false)}>
          Back to the street
        </Button>
      </ShopFront>
    );
  }

  return (
    <ShopFront tone="sponsors" title="Our sponsors" titleId="sponsors-title">
      <p className="max-w-[836px] text-[17px] leading-[26px]">
        PalmettoHacks is free because these teams pay for it. They&apos;ll be on site with mentors, challenges, and people who are hiring. More sponsors to be
        announced.
      </p>
      <div className="mt-3 grid gap-5 md:grid-cols-2 md:gap-7">
        <div className="overflow-hidden rounded-[18px] bg-cream shadow-[0_0_22px_#f2c14e8c,0_14px_22px_#1a083361]">
          <div aria-hidden className="h-[30px]" style={{ background: "repeating-linear-gradient(90deg, var(--coral) 0 12.5%, var(--mustard) 12.5% 25%)" }} />
          <div className="p-5 min-[375px]:p-10 min-[375px]:pt-7">
            <div className="flex h-24 items-center justify-center rounded-xl bg-plum p-4">
              <img src={bic.logo} alt="" className="max-h-full max-w-full object-contain" />
            </div>
            <span className="mt-[18px] inline-block rounded-full bg-mustard px-3 py-[5px] text-sm font-bold">Sponsor</span>
            <h3 className="mt-1.5 font-display text-[28px] font-bold leading-tight">{bic.name}</h3>
            <Button ref={stepInside} variant="market" size="market" className="mt-3" onClick={() => go(true)}>
              Step inside
              <img alt="" src="/market/chevron.svg" className="h-3 w-1.5 max-w-none" />
            </Button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-plum/55 bg-cream/35 p-5 min-[375px]:p-8 text-center">
          <h3 className="font-display text-[30px] font-bold">Your shop here</h3>
          <p className="mt-3 max-w-[300px] text-[17px] leading-[25px]">Put your team in front of hundreds of USC students.</p>
          <Button asChild variant="marketOutlineDark" size="market" className="mt-8 px-6 py-3 text-[17px]">
            <a href={`mailto:${contactEmail}?subject=${encodeURIComponent("Sponsoring PalmettoHacks 2027")}`}>Get in touch</a>
          </Button>
          {/* Shown as text too, for visitors with no email app set up */}
          <p className="mt-3 select-all break-all text-[13px] font-medium min-[375px]:text-[15px]">{contactEmail}</p>
        </div>
      </div>
    </ShopFront>
  );
}
