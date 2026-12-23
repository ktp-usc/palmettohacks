import { Button } from "@/components/ui/button";
import { ShopFront } from "@/components/ui/shop-front";
import { registrationUrl } from "@/lib/site";

const benefits = [
  { title: "Free to attend", body: "No ticket, no entry fee. Just show up.", dot: "bg-coral" },
  { title: "Food on us", body: "Meals are covered for all registered participants.", dot: "bg-teal" },
  { title: "Built for beginners", body: "Any major, any year, any skill level.", dot: "bg-[#b04c6a]" },
  { title: "Teams of up to 4", body: "Come with friends or come alone. We run team formation on site.", dot: "bg-[#c9972a]" },
  { title: "Mentors on hand", body: "KTP members and industry mentors on hand to help.", dot: "bg-violet" },
  { title: "Prizes on the line", body: "Awards for the top teams, judged by industry judges.", dot: "bg-coral" },
];

export default function AboutSection() {
  return (
    <ShopFront tone="about" title="About PalmettoHacks" titleId="about-title" windowClassName="flex flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,418px)] md:gap-8">
      <div className="flex flex-col">
        <h3 className="font-display text-[32px] font-bold leading-[44px] sm:text-[38px]">Where ideas become reality</h3>
        <p className="mt-4 text-[17px] leading-[27px]">
          PalmettoHacks is a hackathon hosted by Kappa Theta Pi at the University of South Carolina. You&apos;ll form a team, pick an idea, and
          build it into something you can demo, with mentors and food along the way.
        </p>
        <Button asChild variant="market" size="market" className="mt-8 w-fit md:mt-auto">
          <a href={registrationUrl} target="_blank" rel="noreferrer">
            Register free
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src="/market/chevron.svg" className="h-3 w-1.5 max-w-none" />
          </a>
        </Button>
      </div>
      <ul className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2">
        {benefits.map((b) => (
          <li key={b.title} className="rounded-[14px] bg-cream p-4 drop-shadow-[0_3px_3px_#1a083338]">
            <h4 className="flex items-center gap-2.5 font-display text-lg font-semibold leading-tight">
              <span aria-hidden className={`size-3 shrink-0 rounded-full ${b.dot}`} />
              {b.title}
            </h4>
            <p className="mt-2.5 text-[15px] leading-[21px] text-plum/90">{b.body}</p>
          </li>
        ))}
      </ul>
    </ShopFront>
  );
}
