import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/street/countdown";
import { RegisterLink } from "@/components/street/register-link";
import { WalkLink } from "@/components/street/walk-link";
import { ShopFront } from "@/components/ui/shop-front";
import { eventDateLabel, eventVenueAddress, eventVenueLabel, registrationUrl } from "@/lib/site";

export default function RegisterSection() {
  return (
    <ShopFront tone="end" title="You made it." titleId="register-title" windowClassName="grid content-start gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h3 className="font-display text-[32px] font-bold leading-[1.15] sm:text-[40px] sm:leading-[46px]">Ready to build something?</h3>
        <p className="mt-14 text-[19px] font-medium leading-[27px] max-md:mt-6">
          {eventDateLabel}
          <br />
          {eventVenueLabel}
          <br />
          {eventVenueAddress}
        </p>
        {!registrationUrl && <p className="mt-8 font-display text-2xl font-semibold">Registration opens soon.</p>}
        <div className="mt-8 flex flex-wrap gap-4">
          {registrationUrl && (
            <Button asChild variant="market" size="market">
              <RegisterLink>
                Register free
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" src="/market/chevron.svg" className="h-3 w-1.5 max-w-none" />
              </RegisterLink>
            </Button>
          )}
          <Button asChild variant="marketOutlineDark" size="market" className="py-[13px]">
            <WalkLink stop={0}>Back to the map</WalkLink>
          </Button>
        </div>
      </div>
      <div>
        <p className="mb-2 font-medium">Doors open in</p>
        <Countdown size="md" />
      </div>
    </ShopFront>
  );
}
