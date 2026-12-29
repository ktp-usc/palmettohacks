import type { CSSProperties } from "react";

import { AISLE, ANGLE, type Booth, type Palette } from "@/lib/booths";

// One market booth built from flat boxes, so every side is real when the camera moves past it. Local space:
// origin at the middle of the front at eye height, +x to the right of someone facing it, +z toward them.
// Plain colours and gradients only: no images, so it costs little graphics memory and stays sharp up close.

const W = 460;
const DEPTH = 220;
const TOP = -290;
const FLOOR = 270;
const COUNTER = 74;

export const face = "absolute left-0 top-0 origin-top-left";
export const flat = (x: number, y: number, z: number, width: number, height: number, turn = "", style?: CSSProperties) => ({
  width,
  height,
  transform: `translate3d(${x}px,${y}px,${z}px) ${turn}`,
  ...style,
});

// Goods as [left, width, height] along a shelf or the counter.
const SHELF_1 = [[34, 34, 38], [88, 26, 26], [150, 34, 34], [262, 30, 40], [330, 36, 28], [398, 24, 36]];
const SHELF_2 = [[52, 24, 30], [112, 40, 34], [210, 22, 44], [288, 34, 30], [372, 38, 36]];
const CRATES = [[40, 56, 30], [122, 74, 44], [262, 48, 26], [350, 62, 40]];

const goods = (items: number[][], bottom: number, colours: Palette["goods"]) =>
  items.map(([left, width, height], i) => (
    <div key={left} className="absolute" style={{ left, width, height, top: bottom - height, background: colours[i % 3] }} />
  ));

export function MarketBooth({ side, z, label, closed, colours: c }: Booth) {
  const wall = `linear-gradient(${c.wallTop}, ${c.wallBottom})`;
  // Inside faces are lit like the back wall, then tinted: the camera sees them from within and from the aisle.
  const sideWall = `linear-gradient(#1b123600, #1b12363d), linear-gradient(${c.side}, ${c.side})`;
  return (
    <div className={`${face} [transform-style:preserve-3d]`} style={{ transform: `translate3d(${side * AISLE}px,0,${z}px) rotateY(${-side * ANGLE}deg)` }}>
      {/* light on the ground */}
      <div className={face} style={flat(-W / 2 - 80, FLOOR - 1, -DEPTH - 40, W + 160, DEPTH + 260, "rotateX(90deg)", { background: "radial-gradient(closest-side, #ffc66b47, #ffc66b00)" })} />

      <div className={face} style={flat(-W / 2, TOP, -DEPTH, W, FLOOR - TOP, "", { background: wall })}>
        {[268, 338].map((y) => (
          <div key={y} className="absolute inset-x-6 h-2 bg-[#8a5a3c]" style={{ top: y }} />
        ))}
        {goods(SHELF_1, 268, c.goods)}
        {goods(SHELF_2, 338, c.goods)}
      </div>
      {[-W / 2, W / 2].map((x) => (
        <div key={x} className={face} style={flat(x, TOP, 0, DEPTH, FLOOR - TOP, "rotateY(90deg)", { background: sideWall })} />
      ))}

      {/* counter: front, top and the goods standing on it */}
      <div className={face} style={flat(-W / 2, COUNTER, 6, W, FLOOR - COUNTER, "", { background: c.counter })}>
        <div
          className="absolute inset-x-6 bottom-14 top-7"
          style={{ background: `repeating-linear-gradient(90deg, transparent 0 101px, ${c.top} 101px 103px), ${c.inset}` }}
        />
        <div className="absolute inset-x-0 bottom-0 h-7" style={{ background: c.plinth }} />
      </div>
      <div className={face} style={flat(-W / 2, COUNTER, -54, W, 66, "rotateX(90deg)", { background: c.top })} />
      <div className={face} style={flat(-W / 2, COUNTER - 60, -20, W, 60)}>{goods(CRATES, 60, c.goods)}</div>

      {closed && (
        <div
          className={`${face} flex items-center justify-center rounded-lg p-3`}
          style={flat(-W / 2 + 20, COUNTER + 40, 10, W - 40, 92, "", { background: "repeating-linear-gradient(-55deg, #f2c14e 0 22px, #3b2358 22px 44px)" })}
        >
          <span className="flex size-full items-center justify-center rounded bg-[#fff6e4] font-display text-[38px] font-bold leading-none text-[#3b2358]">Under construction</span>
        </div>
      )}

      {/* posts, roof, striped awning and its sign */}
      {[-W / 2, W / 2 - 8].map((x) => (
        <div key={x} className={face} style={flat(x, TOP + 100, 26, 8, FLOOR - TOP - 100, "", { background: "#8a5a3c" })} />
      ))}
      <div className={face} style={flat(-W / 2 - 12, TOP, -DEPTH, W + 24, DEPTH + 30, "rotateX(90deg)", { background: c.roof })} />
      <div className={face} style={flat(-W / 2 - 12, TOP, 30, W + 24, 120, "", { background: `repeating-linear-gradient(90deg, ${c.stripeA} 0 44px, ${c.stripeB} 44px 88px)` })} />
      <div
        className={`${face} flex items-center justify-center font-display text-[64px] font-bold leading-none text-[#3b2358]`}
        style={flat(-W / 2 - 12, -188, 32, W + 24, 98, "", { background: c.banner, borderRadius: "0 0 50% 50% / 0 0 26px 26px" })}
      >
        {label}
      </div>
    </div>
  );
}
