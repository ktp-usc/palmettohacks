// Regression check for the scroll timeline. Run: npm run check:walk
import assert from "node:assert/strict";

import { AISLE } from "./booths.ts";
import { project } from "./walk-project.ts";
import { frameAt, holdCenter, SEG, STALLS, STOP_COUNT, stopStart, TOTAL, travel, TURN, VIEW_DISTANCE, viewAt } from "./walk-timeline.ts";

// 1. Every stop is fully open (panel up, street dimmed) at the middle of its hold, and no other shop is.
for (let i = 1; i <= STOP_COUNT; i++) {
  const f = frameAt(holdCenter(i));
  assert.equal(f.panel, i, `stop ${i} opens its own panel`);
  assert.equal(f.panelOpacity, 1, `stop ${i} panel fully open`);
  assert.equal(f.dim, 1, `stop ${i} street fully dimmed`);
  assert.equal(f.stop, i, `stop ${i} is the active stop`);
}

// 2. Continuity: no jump in pose, panel or dim between neighbouring samples, and the camera never backs up.
const STEP = 0.005;
let prev = frameAt(0);
let maxCz = 0, maxYaw = 0, maxOp = 0;
for (let p = STEP; p <= TOTAL + 0.5; p += STEP) {
  const f = frameAt(p);
  maxCz = Math.max(maxCz, Math.abs(f.pose.cz - prev.pose.cz));
  maxYaw = Math.max(maxYaw, Math.abs(f.pose.yaw - prev.pose.yaw));
  maxOp = Math.max(maxOp, Math.abs(f.panelOpacity - prev.panelOpacity), Math.abs(f.dim - prev.dim));
  assert.ok(f.pose.cz <= prev.pose.cz + 1e-6, `camera moved backwards at p=${p.toFixed(3)}`);
  prev = f;
}
assert.ok(maxCz < 40, `cz step ${maxCz}`);
assert.ok(maxYaw < 1, `yaw step ${maxYaw}`);
assert.ok(maxOp < 0.1, `opacity step ${maxOp}`);

// 3. Each stall ends square-on and centred, stays in view on the way in, and is lit before the shop opens.
for (let i = 1; i < STOP_COUNT; i++) {
  const { x, z, side } = STALLS[i - 1];
  const from = stopStart(i);
  const close = frameAt(from + SEG.walk + SEG.enter * 0.65).pose;
  const counter = project(close, x, 0, z);
  for (const t of [0.54, 0.65, 0.79]) {
    const view = frameAt(from + SEG.walk + SEG.enter * t);
    assert.deepEqual(view.pose, close);
    assert.ok(view.panelOpacity < 1e-6 && view.dim < 1e-6, "fully lit counter before the panel opens");
  }
  assert.ok(counter && Math.abs(counter.x) < 1, "counter centered before the shop opens");
  assert.ok(Math.abs(counter.depth - VIEW_DISTANCE) < 1, "camera stands in front of the counter");
  assert.equal(close.yaw, side * TURN);
  for (let p = from; p <= from + SEG.walk + SEG.enter * 0.65; p += STEP) {
    const at = project(frameAt(p).pose, x, 0, z); // its middle: up to 1000px off centre still shows part of the front
    assert.ok(at && Math.abs(at.x) < 1000, `stall ${i} leaves the screen at p=${p.toFixed(2)}`);
  }
}

// 4. A jump between any two places starts and ends exactly on them, stays in the aisle and never shows two shops at once.
const places = [0, ...Array.from({ length: STOP_COUNT }, (_, i) => holdCenter(i + 1))].map(viewAt);
for (const a of places) for (const b of places) {
  if (a === b) continue;
  const end = travel(a, b, 1);
  assert.deepEqual({ ...end, pose: b.pose }, b);
  for (const k of ["cx", "cy", "cz", "yaw", "f"] as const) assert.ok(Math.abs(end.pose[k] - b.pose[k]) < 1e-6, `jump ends off its mark (${k})`);
  assert.deepEqual(travel(a, b, 0).panels, a.panels);
  for (let t = 0; t <= 1; t += 0.01) {
    const v = travel(a, b, t);
    assert.ok(Math.abs(v.pose.cx) < AISLE, "camera leaves the aisle");
    assert.ok(v.panels.filter((o) => o > 0.01).length <= 1, "two shops open during a jump");
  }
}
console.log(`walk timeline ok: max step cz ${maxCz.toFixed(1)}, yaw ${maxYaw.toFixed(2)}, opacity ${maxOp.toFixed(3)}`);
