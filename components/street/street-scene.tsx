"use client";

import { MarketBooth } from "@/components/street/booth";
import { BOOTHS } from "@/lib/booths";
import { STRIPS, type Layer } from "@/lib/street-art";
import { useWalk } from "@/lib/walk";
import { eyeOf, openPose, startPose, STOP_COUNT } from "@/lib/walk-timeline";

// The street in real 3D, in the Figma drawing's colours: booths, floor and light strings inside one camera group
// (#walk-cam) that the walk engine moves. +x is right, +y is down, -z is further down the street.

const REF_EYE = eyeOf(startPose); // the pose whose view is the Figma frame
const FLOOR = 270; // floor height below the eye line

/** A light string, unprojected to its depth: at the start eye it lands exactly on its Figma box. */
function Strip({ name, x, y, w, h, D }: Layer) {
  const k = D / 1500;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/market/street/${name}.webp`}
      alt=""
      width={w}
      height={h}
      draggable={false}
      className="absolute left-0 top-0 max-w-none origin-top-left"
      style={{ transform: `translate3d(${(x - 720) * k}px,${(y - 470) * k}px,${REF_EYE - D}px) scale(${k})` }}
    />
  );
}

// The eye positions the walk can reach from the active stop: the one before, this one and the next. Booths outside
// that span are not mounted, so culling never depends on the exact scroll position (nothing pops mid-walk).
const stopEye = (i: number) => eyeOf(i <= 0 ? startPose : openPose(Math.min(i, STOP_COUNT)));

function Layers() {
  // Reduced motion never moves the camera, so the scene is culled as if it stayed at the start.
  const stop = useWalk((w) => (w.still ? 0 : w.stop));
  const eyes = [stopEye(stop - 1), stopEye(stop), stopEye(stop + 1)];
  const near = (z: number) => z < Math.max(...eyes) + 300 && z > Math.min(...eyes) - 4500;
  return (
    <>
      {BOOTHS.filter((b) => near(b.z)).map((b) => (
        <MarketBooth key={`${b.side}${b.z}`} {...b} />
      ))}
      {STRIPS.filter((l) => near(REF_EYE - l.D)).map((l) => (
        <Strip key={l.name} {...l} />
      ))}
    </>
  );
}

// Cobble rows where the drawing has them, then evenly down the rest of the street.
const ROWS = [1020, 920.8, 839.5, 772.9, 718.3, 673.5, 636.8, 606.7].map((y) => REF_EYE - (FLOOR * 1500) / (y - 470));
for (let z = ROWS[ROWS.length - 1] - 280; z > -12800; z -= 280) ROWS.push(z);
for (let z = ROWS[0] + 160; z < 2200; z += 160) ROWS.push(z);

const SEGMENT = 2600;
const line = "#fff6e414";

/** The floor: sidewalk, road and cobble lines, cut into short planes so no layer exceeds GPU texture limits. */
function Floor() {
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const z0 = 2400 - i * SEGMENT;
        // Road colour runs from the drawing's near purple to its far one along the street.
        const tone = (z: number) => `calc(${z0 - z}px)`;
        return (
          <div
            key={i}
            className="absolute origin-top bg-[#43366a]"
            style={{ left: -1024, top: 0, width: 2048, height: SEGMENT, transform: `translate3d(0,${FLOOR}px,${z0}px) rotateX(-90deg)` }}
          >
            <div
              className="absolute inset-y-0"
              style={{
                left: 640,
                width: 768,
                background: `repeating-linear-gradient(90deg, transparent 0 47px, ${line} 47px 49px, transparent 49px 96px), linear-gradient(to bottom, #6a5590 ${tone(1800)}, #5a487d ${tone(600)}, #4b3b6b ${tone(-1500)}, #65457f ${tone(-6000)})`,
              }}
            />
            {ROWS.filter((z) => z <= z0 && z > z0 - SEGMENT).map((z) => (
              <div key={z} className="absolute h-[3px] bg-[#fff6e41f]" style={{ left: 640, width: 768, top: z0 - z }} />
            ))}
          </div>
        );
      })}
    </>
  );
}

/** The pinned night street. Desktop only; the walk engine drives #walk-cam and sets --s, the frame's scale. */
export function StreetScene() {
  // Both layers are the 1440x900 frame scaled about its vanishing point (720, 470).
  const vp = { transformOrigin: "50% 52.222%", transform: "scale(var(--s, 1))" };
  const cam = { transformOrigin: "0 0 0", transform: "var(--camera)" }; // the walk engine sets --camera on #walk-persp
  return (
    <div
      id="walk-scene"
      aria-hidden
      className="absolute inset-0 hidden overflow-hidden bg-[#1d1545] opacity-0 md:block"
    >
      <div id="walk-sky" className="absolute inset-0">
        <div className="absolute inset-0" style={vp}>
          {/* The frame's sky, moon and buildings, repeated so there is always more of it to turn into. */}
          <div className="absolute -inset-x-[900px] top-[calc(52.222%-470px)] h-[900px] bg-[url(/market/street/backdrop.webp)] bg-[length:1560px_900px] bg-top bg-repeat-x" />
        </div>
      </div>
      {/* Ground beyond the sidewalks, and the haze along the horizon */}
      <div className="absolute inset-x-0 bottom-0 top-[52.222%] bg-gradient-to-b from-[#3a2d5c] to-[#1f163f]" />
      <div id="walk-persp" className="absolute inset-0" style={vp}>
        {/* The floor is its own 3D context, painted first, so it never slices through the foot of a stall. */}
        <div className="absolute left-1/2 top-[52.222%] size-0 [transform-style:preserve-3d]" style={cam}>
          <Floor />
        </div>
        {/* Haze along the horizon, between the far floor and the stalls (frame y 420 to 520). */}
        <div className="absolute -inset-x-1/2 top-[calc(52.222%-50px)] h-[100px] bg-[linear-gradient(transparent,#7a4a8f8c_60%,transparent)]" />
        <div id="walk-cam" className="absolute left-1/2 top-[52.222%] size-0 [transform-style:preserve-3d] will-change-transform" style={cam}>
          <Layers />
        </div>
      </div>
    </div>
  );
}
