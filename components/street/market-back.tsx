import { face, flat } from "@/components/street/booth";
import { ANGLE, BACK_AISLE, type BackItem } from "@/lib/booths";
import { eventDateLabel } from "@/lib/site";

// What stands behind the stalls (second-row tents, food trucks, palmettos under string lights) and the entrance
// gate at the end of the street. Flat colours like the booths, a shade darker so the stalls stay in front.
// Local space as for a booth: x across the front, y down from eye height (floor at 270), z toward the viewer.

const FLOOR = 270;

const TENTS = [["#9c4a62", "#c9a9a6"], ["#2b6a68", "#b9c2b4"], ["#8d6a3c", "#cdb690"]];
const TRUCKS = [["#c95a62", "TACOS"], ["#4f9c94", "BOBA"], ["#b98a3c", "PIZZA"]];

/** A wire with bulbs, from one item to the next. */
const Lights = ({ y }: { y: number }) => (
  <div
    className={face}
    style={flat(-230, y, 0, 460, 24, "", {
      background: "linear-gradient(#e8d3a0, #e8d3a0) top / 100% 3px no-repeat, radial-gradient(circle at 50% 12px, #fff0b8 7px, #ffd98a55 10px, transparent 12px) 0 0 / 46px 24px repeat-x",
    })}
  />
);

// Rounded, so the server and the browser render the same markup.
const polar = (x: number, y: number, angle: number, r: number) =>
  `${Math.round((x + Math.cos((angle * Math.PI) / 180) * r) * 10) / 10} ${Math.round((y + Math.sin((angle * Math.PI) / 180) * r) * 10) / 10}`;

// The palmetto of the South Carolina flag, drawn in the flag's proportions.
// Fan leaves, back to front: [which way it points (-90 is up), stem length, finger length].
const FRONDS = [
  [-91, 30, 44], [-50, 38, 44], [-13, 46, 48], [26, 44, 44], [155, 42, 44], [-168, 46, 46], [-132, 42, 46],
  [72, 24, 38], [112, 22, 38], [-62, 12, 40], [-118, 12, 40], [6, 14, 40], [174, 14, 40], [50, 6, 34], [-150, 4, 30], [-28, 4, 30],
];
const HEART = [272, 130];
const EDGE = "#2b1f57"; // the dark line that separates one leaf from the next

/** A stem from the heart of the crown, opening into long thin fingers. The sideways ones hang a little. */
function frond([angle, stem, blade]: number[]) {
  const [x, y] = polar(HEART[0], HEART[1], angle, stem).split(" ").map(Number);
  const hang = Math.cos((angle * Math.PI) / 180) * 12;
  const fingers = Array.from({ length: 7 }, (_, i) => {
    const off = (i - 3) / 6; // -0.5 to 0.5
    const at = angle + off * 108;
    const reach = blade * (1 - Math.abs(off) * 0.3 - (i % 2) * 0.12);
    return `L${polar(x, y, at - 9, reach * 0.5)}L${polar(x, y, at + hang, reach)}L${polar(x, y, at + 9, reach * 0.5)}`;
  }).join("");
  return `M${polar(HEART[0], HEART[1], angle - 90, 3)}L${x} ${y}${fingers}L${x} ${y}L${polar(HEART[0], HEART[1], angle + 90, 3)}Z`;
}

/** foot: where the trunk meets the ground (a longer trunk makes a taller tree). */
function Palmetto({ width, height, foot }: { width: number; height: number; foot: number }) {
  const [leaf, bark] = ["#327559", "#8a6247"];
  return (
    <svg width={width} height={height} viewBox={`182 55 190 ${foot - 40}`} preserveAspectRatio="xMidYMax meet">
      {/* slim trunk, ringed with notches */}
      <path d={`M266 140L281 140L285 ${foot}L261 ${foot}Z`} fill={bark} />
      <path
        d={Array.from({ length: Math.floor((foot - 190) / 9) }, (_, i) => `M${263 + (i % 2) * 3} ${192 + i * 9}l8 4l9 -4`).join("")}
        fill="none"
        stroke={EDGE}
        strokeWidth="1.6"
      />
      {/* tuft of grass at the foot */}
      <path d={`M234 ${foot + 13}l8 -9l7 2l5 -9l8 6l6 -8l6 7l7 -7l6 8l9 -5l4 9l10 1l4 7q-40 6 -80 -2Z`} fill={leaf} />
      <g fill={leaf} stroke={EDGE} strokeWidth="0.7" strokeLinejoin="round">
        {FRONDS.map((f) => (
          <path key={f.join()} d={frond(f)} />
        ))}
      </g>
    </svg>
  );
}

function Tent({ variant }: { variant: number }) {
  const [a, b] = TENTS[variant % TENTS.length];
  return (
    <>
      <div className={face} style={flat(-170, -90, 0, 340, FLOOR + 90, "", { background: "#4a3566" })} />
      <div className={face} style={flat(-140, -60, 2, 280, 250, "", { background: "linear-gradient(#e9bd78, #b97a52)" })} />
      <div className={face} style={flat(-150, 130, 4, 300, FLOOR - 130, "", { background: a, borderTop: `10px solid ${b}` })} />
      {/* pitched roof */}
      <div
        className={face}
        style={flat(-190, -270, 6, 380, 180, "", { background: `repeating-linear-gradient(90deg, ${a} 0 38px, ${b} 38px 76px)`, clipPath: "polygon(50% 0, 100% 82%, 100% 100%, 0 100%, 0 82%)" })}
      />
      <div className={face} style={flat(170, -90, 0, 90, FLOOR + 90, "rotateY(90deg)", { background: "#3b2a54" })} />
    </>
  );
}

function Truck({ variant }: { variant: number }) {
  const [body, name] = TRUCKS[variant % TRUCKS.length];
  return (
    <>
      <div className={`${face} rounded-t-3xl`} style={flat(-200, -110, 20, 300, 330, "", { background: body })} />
      <div className={face} style={flat(-200, -110, -90, 110, 330, "rotateY(-90deg)", { background: "#3b2a54" })} />
      {/* serving window, awning and the name */}
      <div className={face} style={flat(-166, -20, 22, 232, 120, "", { background: "linear-gradient(#ffe0a0, #e59c5c)", borderBottom: "12px solid #e8d3b8" })} />
      <div className={face} style={flat(-180, -52, 30, 260, 34, "", { background: "repeating-linear-gradient(90deg, #e8d3b8 0 26px, #3b2358 26px 52px)" })} />
      <div className={`${face} text-center font-display text-[46px] font-bold leading-[54px] text-[#fff6e4]`} style={flat(-200, -108, 24, 300, 54)}>
        {name}
      </div>
      {/* cab */}
      <div className={`${face} rounded-tr-[56px]`} style={flat(100, 0, 20, 100, 220, "", { background: body, filter: "brightness(0.85)" })} />
      <div className={`${face} rounded-tr-[34px]`} style={flat(116, 22, 22, 66, 70, "", { background: "#8fb8d8" })} />
      {[-148, 108].map((x) => (
        <div key={x} className={`${face} rounded-full`} style={flat(x, 188, 26, 82, 82, "", { background: "radial-gradient(circle, #8d83a6 0 14px, #1d1537 15px)" })} />
      ))}
    </>
  );
}

export function BackRowItem({ side, z, kind, variant }: BackItem) {
  return (
    <div className={`${face} [transform-style:preserve-3d]`} style={{ transform: `translate3d(${side * BACK_AISLE}px,0,${z}px) rotateY(${-side * ANGLE}deg)` }}>
      {kind === "tent" && <Tent variant={variant} />}
      {kind === "truck" && <Truck variant={variant} />}
      {kind === "palm" && (
        <>
          <div className={face} style={flat(-150, FLOOR - 640, 0, 300, 640)}>
            <Palmetto width={300} height={640} foot={440} />
          </div>
          {/* planter */}
          <div className={face} style={flat(-70, FLOOR - 44, 8, 140, 44, "", { background: "#7a4a5e", borderTop: "8px solid #a2687c" })} />
        </>
      )}
      <Lights y={kind === "palm" ? -300 : -310} />
    </div>
  );
}

// Bulbs over the top of the arch and down the outside of both posts.
const BULBS = [
  ...Array.from({ length: 17 }, (_, i) => {
    const t = Math.PI * (1 + i / 16);
    return [Math.round(380 + 342 * Math.cos(t)), Math.round(310 + 268 * Math.sin(t))];
  }),
  ...Array.from({ length: 10 }, (_, i) => 370 + i * 56).flatMap((y) => [[38, y], [722, y]]),
];

/** The lit entrance gate at the end of the street, in view from the first step. */
export function EntranceGate() {
  return (
    <div className={face} style={flat(-380, FLOOR - 960, -5400, 760, 960)}>
      <svg width="760" height="960" viewBox="0 0 760 960">
        {/* striped posts, like the stall awnings */}
        {[20, 650].map((x) => (
          <g key={x}>
            <rect x={x} y="300" width="90" height="660" fill="#e8564a" />
            <rect x={x + 30} y="300" width="30" height="660" fill="#fff6e4" />
            <rect x={x - 14} y="914" width="118" height="46" rx="8" fill="#7a4a5e" />
          </g>
        ))}
        <path d="M20 310A360 280 0 0 1 740 310H650A270 190 0 0 0 110 310Z" fill="#e8564a" stroke="#f2c14e" strokeWidth="10" />
        <rect x="70" y="230" width="620" height="200" rx="28" fill="#fff6e4" stroke="#f2c14e" strokeWidth="12" />
        <g className="font-display font-bold" textAnchor="middle">
          <text x="380" y="330" fontSize="80" fill="#3b2358">PalmettoHacks</text>
          <text x="380" y="394" fontSize="42" fill="#9c4a62">{eventDateLabel}</text>
        </g>
        <g fill="#fff0b8" stroke="#ffd98a" strokeOpacity="0.45" strokeWidth="12">
          {BULBS.map(([x, y]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r="11" />
          ))}
        </g>
      </svg>
    </div>
  );
}
