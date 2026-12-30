// Layers of the Figma frame "02 Scroll - entering the street" (32:1188), exported to public/market/street/.
// x, y, w, h: the layer's box in the 1440x900 frame. D: how far in front of the start eye it stands (perspective px),
// read off the drawing (a base at screen y is FLOOR*1500/(y-470) away), so the start view reproduces the frame.
export type Layer = { name: string; x: number; y: number; w: number; h: number; D: number };

export const STRIPS: Layer[] = [
  { name: "strip-0", x: 312, y: 247, w: 816, h: 105, D: 5913 },
  { name: "strip-1", x: 367, y: 284, w: 706, h: 96, D: 6877 },
  { name: "strip-2", x: 242, y: 211, w: 956, h: 112, D: 4990 },
  { name: "strip-3", x: 71, y: 135, w: 1298, h: 149, D: 3606 },
  { name: "strip-4", x: 163, y: 174, w: 1114, h: 132, D: 4235 },
  { name: "strip-5", x: -87, y: 45, w: 1614, h: 169, D: 2894 },
  { name: "strip-6", x: -289, y: -59, w: 2018, h: 197, D: 2306 },
];
