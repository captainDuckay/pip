import type { Point } from '../../art/types';

/** How far along a path Pip is: which stroke, and how far into it, in units of the path. */
export interface Step {
  readonly stroke: number;
  readonly along: number;
}

/** A stroke as closely spaced points, each a unit further along than the one before. */
export type Track = readonly Point[];
