import type { CardSize } from './types';

/** Real paint. Everything else in Relief keeps one lightness; a red a child can name does not. */
export const PAINTS = {
  red: 'oklch(0.64 0.21 26)',
  orange: 'oklch(0.75 0.17 56)',
  yellow: 'oklch(0.9 0.17 100)',
  green: 'oklch(0.74 0.18 145)',
  blue: 'oklch(0.65 0.16 250)',
  purple: 'oklch(0.62 0.18 305)',
  pink: 'oklch(0.84 0.1 352)',
  white: 'oklch(0.98 0.005 100)',
} as const;

/** The side of a picture of each size, in tiles. */
export const CARD_SIDES: Readonly<Record<CardSize, number>> = { 1: 20, 2: 30, 3: 40 };

/** The side of a whole puzzle, in tiles: it divides evenly into two, three and four. */
export const PUZZLE_SIDE = 72;
