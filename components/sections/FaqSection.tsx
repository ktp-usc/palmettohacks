"use client";

import { useState } from "react";

import { ShopFront } from "@/components/ui/shop-front";
import { cn } from "@/lib/utils";
import { isDesktop } from "@/lib/walk";

// Answers that mention a date, length or year were rewritten for 2027: the event length is not
// confirmed, so no 24-hour or overnight claims. The date answer is new and minimal.
const faqs = [
  {
    q: "What is a hackathon?",
    a: "Despite the name, it’s not a cybersecurity “hacking” competition. It’s an invention marathon! Students from all majors (Computer Science, Engineering, Business, Design, and beyond) team up to build a product and pitch it to industry judges. Whether a student is writing code, designing a UI, building a robot, or thinking through a business model, there are tracks for them!",
  },
  {
    q: "When and where is PalmettoHacks 2027?",
    a: "PalmettoHacks 2027 is on Saturday, March 20, 2027 in the Swearingen Building at the University of South Carolina, 301 Main St, Columbia, SC 29208. The schedule is still being worked out.",
  },
  {
    q: "Who can participate?",
    a: "PalmettoHacks is open to all university and college students, regardless of year or major. All skill levels are welcome. You don't need to be a CS major to join!",
  },
  {
    q: "Is there a registration fee?",
    a: "PalmettoHacks is completely free to attend. We cover meals for all registered participants. Just bring your laptop and your ideas!",
  },
  {
    q: "Do I need a team?",
    a: "You can register as an individual or as part of a team. Teams can have up to 4 members. If you don't have a team yet, don't worry, we'll host a team formation event at the start of the hackathon so you can find collaborators.",
  },
  {
    q: "What should I bring?",
    a: "Bring your laptop, charger, and any water or snacks you want. We'll provide meals, snacks, Wi-Fi, and a comfortable working environment.",
  },
  {
    q: "What kind of projects can I build?",
    a: "Tracks for 2027 are still being finalized. We'll share challenge themes from our sponsors closer to the event, and you can build pretty much anything, as long as you're creative!",
  },
  {
    q: "Will there be mentors available?",
    a: "Yes! We'll have KTP mentors and industry mentors from our sponsors on-site to help with technical challenges, ideation, and project scoping.",
  },
  {
    q: "How will projects be judged?",
    a: "Projects are evaluated on innovation, technical feasibility, design, and real-world impact. Each team will give a live demo to a panel of judges from our partner companies.",
  },
  {
    q: "What are the prizes?",
    a: "We'll have prizes for the overall top teams after the judging completes. Prize details will be announced closer to the event, but they may include both monetary and internship-based prizes.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  const choose = (i: number, item: HTMLElement | null) => {
    setOpen(i);
    // In the stack, closing a longer answer above can pull this question off screen: bring it back if so.
    if (!isDesktop()) requestAnimationFrame(() => item?.scrollIntoView({ block: "nearest", behavior: "instant" }));
  };

  return (
    <ShopFront tone="faq" title="Questions?" titleId="faq-title" windowClassName="flex flex-col gap-3">
      <div className="grid gap-x-5 gap-y-1 md:grid-cols-2">
        {/* Two columns on desktop, filled column by column so the order reads down the left first */}
        {[faqs.slice(0, 5), faqs.slice(5)].map((col, c) => (
          <ul key={c} className="flex flex-col gap-1">
            {col.map((faq, j) => {
              const i = c * 5 + j;
              const isOpen = open === i;
              return (
                <li key={faq.q} className="scroll-mt-20 scroll-mb-4">
                  <button
                    type="button"
                    onClick={(e) => choose(i, e.currentTarget.closest("li"))}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i} faq-answer`}
                    className={cn(
                      "flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-[23px] px-[18px] py-2 text-left font-display font-medium outline-none drop-shadow-[0_5px_4.5px_#1a083340] transition-[transform,background-color] duration-150 ease-strong focus-visible:ring-2 focus-visible:ring-plum active:scale-[0.98]",
                      isOpen ? "bg-mustard" : "bg-cream [@media(hover:hover)]:hover:bg-white",
                    )}
                  >
                    {faq.q}
                    <span aria-hidden className="relative block size-3 shrink-0">
                      <span className="absolute inset-x-0 top-1/2 h-[2.5px] -translate-y-1/2 rounded-full bg-plum" />
                      {!isOpen && <span className="absolute inset-y-0 left-1/2 w-[2.5px] -translate-x-1/2 rounded-full bg-plum" />}
                    </span>
                  </button>
                  {/* Small windows: the answer sits under its question. The street has one shared answer box below. */}
                  <p id={`faq-answer-${i}`} hidden={!isOpen} className="px-[18px] pb-4 pt-3 text-[15px] leading-[22px] walk:hidden">
                    {faq.a}
                  </p>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      <div id="faq-answer" role="region" aria-live="polite" className="stack:hidden rounded-2xl bg-cream p-[22px] drop-shadow-[0_3px_3px_#1a083338]">
        <h3 className="font-display text-[19px] font-semibold leading-tight">{faqs[open].q}</h3>
        <p className="mt-2.5 text-[15px] leading-[22px] text-plum/90">{faqs[open].a}</p>
      </div>
    </ShopFront>
  );
}
