import { CalendarDays } from "lucide-react";

import MarketMap from "@/components/sections/MarketMap";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/street/countdown";
import { RegisterLink } from "@/components/street/register-link";
import { Stars } from "@/components/street/sky";
import { WalkLink } from "@/components/street/walk-link";
import { eventDateLabel, eventVenueAddress, eventVenueLabel } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */
export default function HeroSection() {
  return (
    <section
      id="home"
      data-walk="hero-fit"
      aria-labelledby="home-title"
      className="relative overflow-hidden bg-gradient-to-b from-night via-night-3 via-60% to-dusk px-6 pb-28 pt-[104px] stack:pt-[88px] walk:min-h-svh lg:pb-24 xl:pl-[72px] xl:pr-10"
    >
      <Stars count={45} band={0.55} seed={3} />
      <img alt="" src="/market/paper-hill-1.svg" className="pointer-events-none absolute -left-5 bottom-0 h-[144px] w-[calc(100%+40px)] max-w-none" />
      <img alt="" src="/market/paper-hill-2.svg" className="pointer-events-none absolute -left-5 bottom-0 h-[81px] w-[calc(100%+40px)] max-w-none" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,760px)] xl:gap-16">
        {/* On small windows the buttons come right after the tagline, so Register is on the first screen of any phone. */}
        <div className="stack:flex stack:flex-col walk:pt-4 walk:xl:pt-6">
          <h1 id="home-title" tabIndex={-1} className="wrap-anywhere rounded-lg outline-none focus-visible:ring-4 focus-visible:ring-mustard font-display text-[42px] font-bold leading-none text-cream stack:-order-2 min-[400px]:text-5xl sm:text-7xl lg:text-6xl xl:text-[68px] 2xl:text-[80px]">
            PalmettoHacks
          </h1>
          <p className="mt-6 max-w-[500px] text-xl leading-8 text-cream/90 stack:-order-2 xl:text-[21px]">
            A hackathon for every major. Team up, pitch an idea, and build something real.
          </p>

          <ul className="mt-6 space-y-3 font-display text-xl font-semibold text-cream sm:text-[23px]">
            <li className="flex items-center gap-4">
              <CalendarDays aria-hidden className="size-7 shrink-0 text-mustard" strokeWidth={2.5} />
              {eventDateLabel}
            </li>
            <li className="flex items-center gap-4">
              <span aria-hidden className="relative block h-[25px] w-[28px] shrink-0">
                <img alt="" src="/market/pin.svg" className="absolute left-[3px] top-0 h-[25px] w-5 max-w-none" />
                <img alt="" src="/market/pin-dot.svg" className="absolute left-[9px] top-[6px] size-2 max-w-none" />
              </span>
              <span>
                {eventVenueLabel}
                <span className="mt-1 block font-sans text-base font-medium text-cream/85">{eventVenueAddress}</span>
              </span>
            </li>
          </ul>

          <p className="mt-6 font-medium text-cream/85">Doors open in</p>
          <Countdown className="mt-2" />

          <div className="mt-9 flex flex-wrap items-center gap-4 stack:-order-1 stack:mt-6">
            <Button asChild variant="market" size="market">
              <RegisterLink>
                Register free
                <img alt="" src="/market/chevron.svg" className="h-3 w-1.5 max-w-none" />
              </RegisterLink>
            </Button>
            <Button asChild variant="marketOutline" size="market" className="py-[13px]">
              <WalkLink stop={1}>
                Walk the street
                <img alt="" src="/market/arrow-down.svg" className="h-1.5 w-3 max-w-none" />
              </WalkLink>
            </Button>
          </div>
          <p className="mt-6 hidden text-cream/80 md:block">Or click any shop on the map</p>
        </div>

        <div className="hidden w-full md:block max-lg:mx-auto max-lg:max-w-[max(360px,calc(100svh-640px))] lg:pt-2">
          <MarketMap />
        </div>
      </div>

      <p className="absolute inset-x-0 bottom-16 hidden text-center text-[15px] font-semibold text-cream/90 walk:block">Scroll to walk in</p>
    </section>
  );
}
