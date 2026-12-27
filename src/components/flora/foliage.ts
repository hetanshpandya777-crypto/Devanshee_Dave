// Real foliage: photographs of English ivy leaves, roses and a seed-to-tree sequence, cut out and normalised
// (public/img/flora, sources and licences in public/img/flora/CREDITS.md). Every leaf is rotated so its tip points up;
// (ax, ay) is where it joins the stem, as a fraction of the image. `k` evens out the blade size, since some
// leaves carry a long stalk. Each leaf comes in two sizes: full (320px tall) and -sm (112px) for small sprigs.
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const floraUrl = (id: string) => `${base}img/flora/${id}.webp`;

export interface LeafImg { id: string; w: number; h: number; ax: number; ay: number; k: number }
export const LEAVES: LeafImg[] = [
  { id: 'leaf-1', w: 177, h: 320, ax: 0.495, ay: 0.995, k: 1.3 },
  { id: 'leaf-2', w: 222, h: 320, ax: 0.669, ay: 0.993, k: 1.25 },
  { id: 'leaf-3', w: 365, h: 320, ax: 0.524, ay: 0.9, k: 0.9 },
  { id: 'leaf-4', w: 297, h: 320, ax: 0.166, ay: 0.996, k: 1.1 },
  { id: 'leaf-5', w: 318, h: 320, ax: 0.483, ay: 0.807, k: 0.95 },
  { id: 'leaf-6', w: 379, h: 320, ax: 0.365, ay: 0.972, k: 0.95 },
  { id: 'leaf-7', w: 273, h: 320, ax: 0.022, ay: 0.46, k: 1 },
];
/** A leaf for position i: a fixed shuffle so neighbours differ, the same on every render. */
export const leafFor = (i: number) => LEAVES[(i * 5 + 3) % LEAVES.length];

export const ROSES = {
  open: { id: 'rose-open', w: 332, h: 320 },
  half: { id: 'rose-half', w: 263, h: 320 },
  bud: { id: 'rose-bud', w: 155, h: 320 },
};
export const SPRIGS = [
  { id: 'sprig-1', w: 1400, h: 341 },
  { id: 'sprig-2', w: 303, h: 1100 },
  { id: 'sprig-3', w: 575, h: 1100 },
];
export const STAGES = [
  { id: 'stage-1', w: 495, h: 420 },
  { id: 'stage-2', w: 618, h: 420 },
  { id: 'stage-3', w: 245, h: 420 },
  { id: 'stage-4', w: 207, h: 420 },
  { id: 'stage-5', w: 248, h: 420 },
];

/** Leaf height in stem units at scale 1 (matches the old drawn leaf, about 44 units). */
export const LEAF_UNITS = 46;
