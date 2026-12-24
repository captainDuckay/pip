import type { Bitmap } from '@captainduckay/relief';

/** A drawing and the shape of the paper it is on, both the same size. */
export interface Print {
  readonly tiles: Bitmap;
  readonly shape: Bitmap;
}
