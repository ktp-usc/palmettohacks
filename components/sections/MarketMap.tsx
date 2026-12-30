import { RegisterLink } from "@/components/street/register-link";
import { WalkLink } from "@/components/street/walk-link";

// The map is drawn on a 760 x 744 board and scaled with container-query units,
// so every size below is in board pixels converted to cqw.
const u = (n: number) => `${((n / 760) * 100).toFixed(3)}cqw`;
const box = (x: number, y: number, w: number, h: number) => ({ left: u(x), top: u(y), width: u(w), height: u(h) });

/* eslint-disable @next/next/no-img-element */
function Art({ src, x, y, w, h }: { src: string; x: number; y: number; w: number; h: number }) {
  return <img alt="" src={`/market/${src}.svg`} className="absolute max-w-none" style={box(x, y, w, h)} />;
}

const TREES: [number, number][] = [[10, 664], [674, 594], [484, 320], [215, 440], [44, 50], [484, 520], [150, 682], [534, 614], [224, 14], [484, 140]];

const SHOPS = [
  { stop: 1, x: 45, y: 515, roof: "var(--coral)", title: "About", sub: "What it is", labelX: 27.5 },
  { stop: 2, x: 555, y: 434, roof: "var(--mustard)", title: "Sponsors", sub: "Our partners", labelX: 16.5 },
  { stop: 3, x: 45, y: 323, roof: "var(--shop-tracks-awn)", title: "Tracks", sub: "Under construction", labelX: -1 },
  { stop: 4, x: 555, y: 242, roof: "var(--shop-schedule-awn)", title: "Schedule", sub: "Under construction", labelX: -1 },
  { stop: 5, x: 45, y: 131, roof: "var(--teal)", title: "Organizer", sub: "Who runs it", labelX: 13 },
  { stop: 6, x: 555, y: 50, roof: "var(--rose)", title: "FAQ", sub: "Your questions", labelX: 10 },
];

export default function MarketMap() {
  return (
    <div
      className="relative aspect-[760/744] w-full overflow-hidden rounded-[30px] bg-cream-2 shadow-[0_10px_26px_#1a083366] [container-type:inline-size]"
      style={{ borderRadius: u(30) }}
    >
      <Art src="meadow-1" x={-60} y={560} w={300} h={260} />
      <Art src="meadow-1" x={520} y={540} w={300} h={260} />
      <Art src="meadow-2" x={520} y={-40} w={300} h={200} />
      <Art src="meadow-3" x={-80} y={-60} w={300} h={220} />
      <Art src="meadow-4" x={560} y={300} w={260} h={140} />
      <Art src="road-edge" x={312} y={28.02} w={136} h={709.96} />
      <Art src="road" x={321} y={36.96} w={118} h={692} />
      <Art src="road-dashes" x={348.5} y={64.48} w={63} h={637.04} />
      {TREES.map(([x, y]) => (
        <span key={`${x}-${y}`}>
          <Art src="tree" x={x - 3} y={y - 1} w={58} h={58} />
          <Art src="tree-top" x={x + 9} y={y + 7} w={34} h={34} />
        </span>
      ))}
      <Art src="path-about" x={107} y={550} w={236} h={26} />
      <Art src="path-sponsors" x={377} y={469} w={266} h={26} />
      <Art src="path-organizer" x={107} y={358} w={286} h={26} />
      <Art src="path-faq" x={337} y={277} w={306} h={26} />
      <Art src="path-organizer" x={107} y={166} w={286} h={26} />
      <Art src="path-faq" x={337} y={85} w={306} h={26} />

      {SHOPS.map((s) => (
        <WalkLink
          key={s.stop}
          stop={s.stop}
          className="group absolute rounded-[10px] outline-none focus-visible:ring-4 focus-visible:ring-plum"
          style={box(s.x, s.y, 150, 166)}
        >
          <span
            className="absolute left-0 top-0 block w-full overflow-hidden shadow-[0_4px_8px_#1a08334d] transition-[transform,box-shadow] duration-150 ease-strong group-active:scale-[0.97] [@media(hover:hover)]:group-hover:-translate-y-1 [@media(hover:hover)]:group-hover:shadow-[0_12px_16px_#1a083361]"
            style={{ height: u(96), borderRadius: u(10), background: s.roof }}
          >
            <span className="absolute inset-0" style={{ background: "repeating-linear-gradient(90deg, transparent 0 16.667%, var(--cream) 16.667% 33.333%)" }} />
            <span className="absolute inset-x-0 bottom-0 bg-black/10" style={{ height: u(10) }} />
          </span>
          <span
            className="absolute flex flex-col items-center whitespace-nowrap bg-cream shadow-[0_3px_6px_#1a083347]"
            style={{ left: u(s.labelX), top: u(106), borderRadius: u(14), padding: `${u(8)} ${u(16)}` }}
          >
            <span className="font-display font-bold leading-none text-plum" style={{ fontSize: u(20) }}>{s.title}</span>
            <span className="font-medium text-plum/80" style={{ fontSize: u(14), marginTop: u(4) }}>{s.sub}</span>
          </span>
        </WalkLink>
      ))}

      <RegisterLink
        className="group absolute flex items-center justify-center bg-mustard font-display font-bold text-plum shadow-[0_4px_8px_#1a08334d] outline-none transition-transform duration-150 ease-strong focus-visible:ring-4 focus-visible:ring-plum active:scale-[0.97] [@media(hover:hover)]:hover:-translate-y-1"
        style={{ ...box(300, 18, 160, 64), borderRadius: u(12), fontSize: u(24) }}
      >
        Register
      </RegisterLink>

      <span className="absolute bg-violet shadow-[0_2px_4px_#1a08334d]" style={{ ...box(318, 688, 20, 30), borderRadius: u(4) }} />
      <span className="absolute bg-violet shadow-[0_2px_4px_#1a08334d]" style={{ ...box(422, 688, 20, 30), borderRadius: u(4) }} />
      <span className="absolute bg-coral" style={{ ...box(318, 684, 124, 12), borderRadius: u(4) }} />

      <span
        className="absolute whitespace-nowrap bg-plum font-semibold text-cream"
        style={{ right: u(401), top: u(617), borderRadius: u(14), padding: `${u(8)} ${u(14)}`, fontSize: u(15) }}
      >
        You are here
      </span>
      <Art src="pin-person" x={350.5} y={595.5} w={59} h={71.5} />
    </div>
  );
}
