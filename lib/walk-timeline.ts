import { AISLE, ANGLE, SHOPS } from "./booths.ts";

// Scroll position -> camera pose. Time is measured in screens of scroll (1 = one viewport height).
// Per stop: walk (camera strolls up, turning until the stall faces it head on), enter (the shop opens),
// hold (read it), exit (shop closes, camera turns back to the street).

export const INTRO = 1.0; // landing map zooms into the street
export const SEG = { walk: 0.9, enter: 1.4, hold: 0.7, exit: 0.6 } as const;
export const LAST_HOLD = 1.2;
const STOP_LEN = SEG.walk + SEG.enter + SEG.hold + SEG.exit;
export const STOP_COUNT = SHOPS.length + 1; // the stalls, then Register at the gate

export const stopStart = (i: number) => INTRO + (i - 1) * STOP_LEN;
export const TOTAL = stopStart(STOP_COUNT) + SEG.walk + SEG.enter + LAST_HOLD;

/** Scroll (in screens, from the top of the street track) that rests in the middle of stop i's shop. */
export const holdCenter = (i: number) => stopStart(i) + SEG.walk + SEG.enter + (i === STOP_COUNT ? LAST_HOLD : SEG.hold) / 2;

// f: focal length (the CSS perspective). Shorter than 1500 at a stall, to fit its whole front from close by.
export type Pose = { cx: number; cy: number; cz: number; yaw: number; f: number };

// The eye is at z = cz + 1500.
export const GATE_Z = -3400;
export const TURN = ANGLE; // degrees: exactly the angle that puts a stall front square to the camera
export const VIEW_DISTANCE = 700; // eye to stall front
export const LENS = 875;
// One entry per stop; side 0 is the far end of the street.
export const STALLS = SHOPS.map((shop) => ({ label: shop.label, side: shop.side, z: shop.z, x: shop.side * AISLE }));
export const STOP_WORLD = [...STALLS, { side: 0, z: GATE_Z, x: 0 }] as const;
export const STOP_Z = STOP_WORLD.map((w) => w.z);
export const STOP_SIDE = STOP_WORLD.map((w) => w.side);

const START: Pose = { cx: 0, cy: 0, cz: 340, yaw: 0, f: 1500 };
export const startPose = START;
const INTRO_FROM: Pose = { ...START, cz: 650 };
const insidePoses: Pose[] = STOP_WORLD.map(({ side, z, x }) => {
  if (!side) return { cx: 0, cy: 0, cz: z + 950 - 1500, yaw: 0, f: 1500 };
  const yaw = side * TURN;
  const rad = (yaw * Math.PI) / 180;
  return { cx: x - Math.sin(rad) * VIEW_DISTANCE, cy: 12, cz: z + Math.cos(rad) * VIEW_DISTANCE - 1500, yaw, f: LENS };
});
const inside = (i: number): Pose => insidePoses[i - 1];
/** Where the camera rests after leaving shop i: back on the centre line, facing down the street (it never backs up). */
const restPose = (i: number): Pose => ({ ...START, cz: insidePoses[i - 1].cz });
export const openPose = inside;
export const restingPose = restPose;

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const smooth = (t: number) => (t = clamp01(t)) * t * (3 - 2 * t);
const mix = (a: Pose, b: Pose, t: number): Pose => ({
  cx: a.cx + (b.cx - a.cx) * t,
  cy: a.cy + (b.cy - a.cy) * t,
  cz: a.cz + (b.cz - a.cz) * t,
  yaw: a.yaw + (b.yaw - a.yaw) * t,
  f: a.f + (b.f - a.f) * t,
});

export type Frame = {
  pose: Pose;
  panel: number; // which stop's shop is opening (0 = none)
  panelOpacity: number;
  dim: number; // how dark the street is behind the shop
  stop: number; // active stop for nav and trail
};

/** Everything the page needs for scroll position `p` (screens). */
export function frameAt(p: number): Frame {
  let pose = p < INTRO ? mix(INTRO_FROM, START, smooth(p / INTRO)) : START;
  let panel = 0;
  let panelOpacity = 0;
  let dim = 0;

  for (let i = 1; i <= STOP_COUNT; i++) {
    const t0 = stopStart(i);
    if (p < t0) break;
    const w = p - t0;
    const from = i === 1 ? START : restPose(i - 1);
    const to = inside(i);
    // One continuous move: stroll forward, then drift across and turn so the stall is in view the whole way.
    const u = w / (SEG.walk + SEG.enter * 0.52);
    const ahead = mix(from, to, smooth(u));
    pose = { ...ahead, cx: from.cx + (to.cx - from.cx) * smooth((u - 0.2) / 0.8), yaw: from.yaw + (to.yaw - from.yaw) * smooth((u - 0.3) / 0.7) };
    if (w < SEG.walk) continue;
    const e = w - SEG.walk;
    if (e < SEG.enter) {
      const t = e / SEG.enter;
      const shop = i < STOP_COUNT;
      // Leave a quarter of the entry fully lit at the counter before revealing the content.
      panel = i;
      panelOpacity = shop ? smooth((t - 0.79) / 0.21) : smooth((t - 0.7) / 0.3);
      dim = shop ? panelOpacity : smooth((t - 0.45) / 0.45);
      continue;
    }
    const h = e - SEG.enter;
    const holdLen = i === STOP_COUNT ? LAST_HOLD : SEG.hold;
    if (h < holdLen || i === STOP_COUNT) {
      pose = inside(i);
      panel = i;
      panelOpacity = 1;
      dim = 1;
      continue;
    }
    const x = (h - holdLen) / SEG.exit;
    if (x < 1) {
      pose = mix(inside(i), restPose(i), smooth((x - 0.1) / 0.9));
      panel = i;
      panelOpacity = 1 - smooth(x / 0.35);
      dim = 1 - smooth((x - 0.15) / 0.5);
    } else {
      pose = restPose(i);
    }
  }

  let stop = 0;
  for (let i = 1; i <= STOP_COUNT; i++) if (p >= stopStart(i) + SEG.walk * 0.55) stop = i;
  return { pose, panel, panelOpacity, dim, stop };
}

/** What is on screen: the street frame plus how far the landing map has given way to it. */
export type View = { pose: Pose; panels: number[]; dim: number; lift: number; street: number };

export function viewAt(p: number): View {
  const f = frameAt(p);
  return {
    pose: f.pose,
    panels: STOP_WORLD.map((_, i) => (f.panel === i + 1 ? f.panelOpacity : 0)),
    dim: f.dim,
    lift: smooth(p / (INTRO * 0.9)),
    // One shared window so the map and the street cross-fade: the two always add up to a full picture.
    street: smooth((p - 0.12) / 0.5),
  };
}

/** A jump from one view to another, t 0..1: the open shop closes, the camera glides over, the next shop opens. */
export function travel(a: View, b: View, t: number): View {
  const go = smooth((t - 0.08) / 0.74);
  const pose = mix(a.pose, b.pose, go);
  // On a long trip look down the street on the way, rather than sliding sideways past the stalls.
  pose.yaw *= 1 - 0.85 * Math.sin(Math.PI * go) * Math.min(1, Math.abs(b.pose.cz - a.pose.cz) / 1200);
  const out = 1 - smooth(t / 0.3);
  const open = smooth((t - 0.68) / 0.32);
  const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
  return {
    pose,
    panels: a.panels.map((from, i) => (from && b.panels[i] ? lerp(from, b.panels[i], go) : from * out + b.panels[i] * open)),
    dim: lerp(a.dim, b.dim, go),
    lift: lerp(a.lift, b.lift, go),
    street: lerp(a.street, b.street, smooth(b.street > a.street ? t / 0.5 : (t - 0.5) / 0.5)),
  };
}

/** How long a jump takes, in ms: longer for a longer trip or a wider turn. */
export const travelTime = (a: View, b: View) =>
  850 + 450 * Math.min(1, Math.max(Math.abs(b.pose.cz - a.pose.cz) / 3000, Math.abs(b.pose.yaw - a.pose.yaw) / (2 * TURN)));

/** Eye position along the street (z) for a pose; the eye stands 1500 in front of the camera group. */
export const eyeOf = (pose: Pose) => pose.cz + 1500;

// Frame the two rows against the viewport, including wide desktop windows.
export function streetScale(width: number, height: number) {
  return Math.min(width / 1440, height / 810);
}
