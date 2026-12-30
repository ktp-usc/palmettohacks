import { ShopFront } from "@/components/ui/shop-front";
import { contactEmail } from "@/lib/site";

const contactLinks = [
  { label: contactEmail, href: `mailto:${contactEmail}`, dot: "bg-coral", external: false },
  { label: "ktpusc.com", href: "https://ktpusc.com", dot: "bg-teal", external: true },
  { label: "@ktpusc", site: "Instagram", href: "https://www.instagram.com/ktpusc", dot: "bg-[#b04c6a]", external: true },
  { label: "KTP at USC", site: "LinkedIn", href: "https://www.linkedin.com/company/ktpusc", dot: "bg-violet", external: true },
];

const facts = [
  {
    title: "A professional technology fraternity",
    description: "Kappa Theta Pi is a co-ed organization built around technology, with chapters at universities across the country.",
  },
  {
    title: "Professional Development Team",
    description: "Our PD Team helps members excel in the workforce through workshops, events like this, and industry connections.",
  },
  {
    title: "Students running it end to end",
    description: "PalmettoHacks is planned and staffed by chapter members. The people checking you in are the people who built the event.",
  },
];

export default function OrganizersSection() {
  return (
    <ShopFront tone="organizer" title="Organizer" titleId="organizer-title" windowClassName="grid gap-6 md:grid-cols-2 md:gap-8">
      <div>
        <div className="flex items-center gap-5">
          <div aria-hidden className="flex size-24 shrink-0 items-center justify-center rounded-2xl bg-cream font-display text-[28px] font-bold shadow-[0_3px_3px_#1a083338]">
            ΚΘΠ
          </div>
          <div>
            <h3 className="font-display text-[32px] font-bold leading-[1.1] sm:text-[34px]">Kappa Theta Pi</h3>
            <p className="mt-2 text-sm leading-[19px]">
              Professional Development Team
              <br />
              University of South Carolina
            </p>
          </div>
        </div>
        <p className="mt-5 leading-[25px]">
          PalmettoHacks is organized by the Professional Development Team @ Kappa Theta Pi. We&apos;re students at USC who wanted a hackathon here,
          so we built one, and we answer every email that comes through the addresses below.
        </p>
        <ul className="mt-6 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2">
          {contactLinks.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="flex min-h-11 items-center gap-2.5 rounded-full bg-cream px-3.5 py-2 text-sm font-medium break-all drop-shadow-[0_3px_3px_#1a083338] outline-none transition-transform duration-150 ease-strong focus-visible:ring-2 focus-visible:ring-plum [@media(hover:hover)]:hover:-translate-y-0.5"
              >
                <span aria-hidden className={`size-3 shrink-0 rounded-full ${c.dot}`} />
                <span>
                  {c.label}
                  {c.site && <span className="sr-only"> on {c.site}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ul className="flex flex-col gap-2.5">
        {facts.map((f) => (
          <li key={f.title} className="rounded-[14px] bg-cream p-5 drop-shadow-[0_3px_3px_#1a083338]">
            <h4 className="font-display text-base font-semibold">{f.title}</h4>
            <p className="mt-2 text-sm leading-[21px] text-plum/90">{f.description}</p>
          </li>
        ))}
      </ul>
    </ShopFront>
  );
}
