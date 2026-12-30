// Where every booth stands and its colours, taken from the Figma frame (32:1188).
// side: -1 left of the aisle, 1 right. z: further down the street is more negative.

export type Palette = {
  stripeA: string; stripeB: string; roof: string; banner: string;
  wallTop: string; wallBottom: string; side: string;
  counter: string; inset: string; plinth: string; top: string; goods: [string, string, string];
};

const cream = { stripeB: "#FFF6E4", banner: "#FFF6E4", top: "#FFF6E4", wallTop: "#FFE7A8", wallBottom: "#E9A25A" };
const about: Palette = { ...cream, stripeA: "#E8564A", roof: "#EF8678", side: "#B3767A", counter: "#F4A28C", inset: "#F8BFAB", plinth: "#B3767A", goods: ["#6CC5B0", "#5B3F8C", "#F2C14E"] };
const sponsors: Palette = { ...cream, stripeA: "#2F7F6F", roof: "#6DA392", side: "#5B8C91", counter: "#6CC5B0", inset: "#9FD6C2", plinth: "#5B8C91", goods: ["#F4A28C", "#C99A2B", "#A64D73"] };
const organizer: Palette = { ...cream, stripeA: "#C39431", roof: "#D1AE65", side: "#B58C55", counter: "#E9B852", inset: "#EDCA83", plinth: "#AD8555", goods: ["#429487", "#5C3F8C", "#EB9B8C"] };
const faq: Palette = { ...cream, stripeA: "#5C3F8C", roof: "#8A73A4", side: "#AB5E86", counter: "#DA7799", inset: "#E49FB1", plinth: "#A35A83", goods: ["#5C3F8C", "#6CBCAD", "#EC9D8C"] };

const tracks: Palette = { ...cream, stripeA: "#3F68B0", roof: "#7F9CCB", side: "#6A7FB0", counter: "#86AEE0", inset: "#B0CBEB", plinth: "#6A7FB0", goods: ["#F2C14E", "#E8564A", "#5B3F8C"] };
const schedule: Palette = { ...cream, stripeA: "#64873A", roof: "#93AE6E", side: "#7F9468", counter: "#A9C76B", inset: "#C8DC9B", plinth: "#7F9468", goods: ["#E8564A", "#5B3F8C", "#F2C14E"] };

export type Booth = { side: -1 | 1; z: number; label?: string; closed?: boolean; colours: Palette };

const fillers = [about, faq, sponsors, organizer];
const row = (side: -1 | 1, zs: number[]): Booth[] => zs.map((z, i) => ({ side, z, colours: fillers[(i + (side > 0 ? 2 : 1)) % 4] }));

export const AISLE = 380; // a booth's front centre stands this far from the middle of the street
export const ANGLE = 63.4; // degrees a front is turned from facing the entrance toward the aisle, as drawn

/** The ones the walk stops at, in walking order. */
export const SHOPS = [
  { side: -1, z: 700, label: "About", colours: about },
  { side: 1, z: 350, label: "Sponsors", colours: sponsors },
  { side: -1, z: -400, label: "Tracks", closed: true, colours: tracks },
  { side: 1, z: -750, label: "Schedule", closed: true, colours: schedule },
  { side: -1, z: -1300, label: "Organizer", colours: organizer },
  { side: 1, z: -1650, label: "FAQ", colours: faq },
] as const;

export const BOOTHS: Booth[] = [
  ...SHOPS,
  // Few on purpose: every booth is drawn for the whole walk.
  ...row(-1, [150, -1850, -2600, -3300]),
  ...row(1, [-200, -2200, -2950, -3700]),
];

// The row behind the booths, so turning to a stall shows more market instead of bare ground.
export const BACK_AISLE = 1040; // distance from the middle of the street
export type BackItem = { side: -1 | 1; z: number; kind: "tent" | "truck" | "palm"; variant: number };

const PATTERN = ["truck", "palm", "tent", "palm", "tent"] as const;
const backRow = (side: -1 | 1): BackItem[] =>
  Array.from({ length: 10 }, (_, i) => {
    // The offset lines a truck up beside each stop, where the camera can see past the booth.
    const n = i + (side > 0 ? 4 : 0);
    return { side, z: (side < 0 ? 1150 : 1190) - i * 420, kind: PATTERN[n % PATTERN.length], variant: Math.floor(n / PATTERN.length) + (side > 0 ? 1 : 0) };
  });

export const BACK_ROW: BackItem[] = [...backRow(-1), ...backRow(1)];
