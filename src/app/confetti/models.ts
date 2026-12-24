/** A piece of paper in the air. */
export interface Flake {
  readonly x: number;
  readonly y: number;
  /** Tiles it falls in a tick. */
  readonly speed: number;
  readonly side: number;
}
