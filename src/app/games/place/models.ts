/** A piece in the child's hand. */
export interface Held {
  readonly piece: number;
  readonly pointer: number;
  readonly startX: number;
  readonly startY: number;
  /** CSS pixels per tile when it was picked up. */
  readonly tile: number;
  /** How far it has been moved, in tiles. */
  readonly dx: number;
  readonly dy: number;
}
