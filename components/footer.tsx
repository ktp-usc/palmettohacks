import { contactEmail } from "@/lib/site";

/* eslint-disable @next/next/no-img-element */
export default function Footer() {
  return (
    <footer id="site-footer" className="bg-night-2 px-6 py-6 lg:h-[100px] lg:px-[72px]">
      <div className="mx-auto flex max-w-[1296px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-bold">
            <img src="/market/logo-mark.svg" alt="" className="h-7 w-auto translate-y-[8.5%]" />
            PalmettoHacks
          </p>
          <p className="mt-1 text-sm text-cream/85">Organized by Kappa Theta Pi at the University of South Carolina.</p>
        </div>
        <p className="flex flex-wrap items-center gap-x-3 text-sm">
          <a href={`mailto:${contactEmail}`} className="inline-flex min-h-11 items-center rounded underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-mustard">{contactEmail}</a>
          <span aria-hidden>·</span>
          <a href="https://ktpusc.com" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-mustard">ktpusc.com</a>
          <span aria-hidden>·</span>
          <a href="https://www.instagram.com/ktpusc" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-mustard">@ktpusc<span className="sr-only"> on Instagram</span></a>
        </p>
      </div>
    </footer>
  );
}
