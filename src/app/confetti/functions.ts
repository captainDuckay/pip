import { Bitmap, PixelSize } from '@captainduckay/relief';
import { Random } from '../random/types';
import { Flake } from './models';

const TILES_PER_FLAKE = 260;
const SLOWEST = 1.2;
const FASTEST = 3;
const LARGEST = 3;

/** Flakes above the plane, spread out so that they do not all arrive at once. */
export function throwFlakes({ width, height }: PixelSize, random: Random): Flake[] {
  return Array.from({ length: Math.floor((width * height) / TILES_PER_FLAKE) }, () => ({
    x: Math.floor(random() * width),
    y: -LARGEST - random() * height,
    speed: SLOWEST + random() * (FASTEST - SLOWEST),
    side: 1 + Math.floor(random() * LARGEST),
  }));
}

export const heightAfter = ({ y, speed }: Flake, tick: number): number =>
  Math.floor(y + speed * tick);

/** Whether every flake has fallen out of the plane. */
export const hasLanded = (flakes: readonly Flake[], height: number, tick: number): boolean =>
  flakes.every((flake) => heightAfter(flake, tick) >= height);

/** The flakes a while after they were thrown, swaying as they fall. */
export function drawFlakes(
  flakes: readonly Flake[],
  { width, height }: PixelSize,
  tick: number,
): Bitmap {
  const sky = new Bitmap(width, height);
  flakes.forEach((flake, i) => {
    const sway = Math.round(2 * Math.sin((tick + i) / 5));
    sky.fillRect(flake.x + sway, heightAfter(flake, tick), flake.side, flake.side);
  });
  return sky;
}
