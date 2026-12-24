/** A size, in tiles unless it says otherwise. */
export interface Extent {
  readonly width: number;
  readonly height: number;
}

/** Where something stands: its top left corner, in tiles. */
export interface Place {
  readonly x: number;
  readonly y: number;
}

/** A thing of some size at some place. */
export interface Box extends Extent, Place {}

/** Things set out on a board, and the size of that board. */
export interface Arrangement extends Extent {
  readonly places: readonly Place[];
}

export interface Fitted {
  /** Which of the layouts allows the largest tiles. */
  readonly index: number;
  /** CSS pixels per tile. */
  readonly pitch: number;
}
