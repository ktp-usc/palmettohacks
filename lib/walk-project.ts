import type { Pose } from "./walk-timeline";

const D = 1500; // the eye stands this far in front of the camera group

/** Where a world point lands on screen (px from the vanishing point; +x right, +y down), matching the camera
 * transform in walk-engine: perspective(f) translateZ(f) rotateY(yaw) translate3d(-cx,-cy,-cz-1500).
 * Returns null for points at or behind the eye. `w` is the distance in front of the eye. */
export function project(pose: Pose, x: number, y: number, z: number) {
  const a = (pose.yaw * Math.PI) / 180;
  const px = x - pose.cx;
  const pz = z - pose.cz - D;
  const rx = px * Math.cos(a) + pz * Math.sin(a);
  const depth = px * Math.sin(a) - pz * Math.cos(a);
  const w = depth / pose.f;
  if (w <= 0.001) return null;
  return { x: rx / w, y: (y - pose.cy) / w, w, depth };
}
