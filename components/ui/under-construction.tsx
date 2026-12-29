import { ShopFront, type ShopTone } from "@/components/ui/shop-front";

/** A stall that has a place on the street but nothing to sell yet: a barricade in the window and what is known so far. */
export function UnderConstruction({ tone, title, titleId, children }: { tone: ShopTone; title: string; titleId: string; children: React.ReactNode }) {
  return (
    <ShopFront tone={tone} title={title} titleId={titleId} windowClassName="grid content-center items-center gap-8 md:grid-cols-2 md:gap-10">
      <div>
        <h3 className="font-display text-[32px] font-bold leading-[1.15] sm:text-[40px]">Under construction</h3>
        <div className="mt-5 space-y-4 text-[17px] leading-[27px]">{children}</div>
      </div>
      <svg aria-hidden viewBox="0 0 380 270" className="mx-auto w-full max-w-[380px] max-md:order-first max-md:max-w-[240px]">
        <defs>
          <pattern id={`${tone}-hazard`} width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)">
            <rect width="56" height="56" fill="var(--mustard)" />
            <rect width="28" height="56" fill="var(--plum)" />
          </pattern>
        </defs>
        <ellipse cx="190" cy="252" rx="176" ry="12" fill="#1a0833" opacity="0.16" />
        {[70, 294].map((x) => (
          <g key={x}>
            <rect x={x} y="50" width="16" height="202" rx="4" fill="#8a5a3c" />
            <rect x={x - 24} y="238" width="64" height="14" rx="5" fill="#6d452d" />
            <circle cx={x + 8} cy="34" r="19" fill="var(--coral)" />
            <circle cx={x + 2} cy="28" r="6" fill="var(--cream)" opacity="0.7" />
          </g>
        ))}
        {[66, 150].map((y) => (
          <rect key={y} x="20" y={y} width="340" height="56" rx="10" fill={`url(#${tone}-hazard)`} stroke="var(--cream)" strokeWidth="6" />
        ))}
      </svg>
    </ShopFront>
  );
}
