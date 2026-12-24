import { curve } from '../art/shapes';
import { Point } from '../art/types';
import { Strokes } from './types';

const road = (...points: readonly Point[]): Strokes => [points];
const sign = (...strokes: Strokes): Strokes => strokes;

const WAVE_STEPS = 40;

const waves: readonly Point[] = Array.from({ length: WAVE_STEPS + 1 }, (_, i) => {
  const share = i / WAVE_STEPS;
  return [6 + 88 * share, 35 - 20 * Math.sin(share * Math.PI * 4)] as const;
});

const SPIRAL_STEPS = 60;

const spiral: readonly Point[] = Array.from({ length: SPIRAL_STEPS + 1 }, (_, i) => {
  const share = i / SPIRAL_STEPS;
  const angle = Math.PI + share * Math.PI * 3;
  const reach = 1 - 0.8 * share;
  return [50 + 42 * reach * Math.cos(angle), 35 + 30 * reach * Math.sin(angle)] as const;
});

/** Paths to follow with a finger, from a straight road to the strokes of figures and letters. */
export const TRACE_PATHS = {
  across: road([8, 35], [92, 35]),
  back: road([92, 35], [8, 35]),
  down: road([25, 8], [25, 82]),
  up: road([25, 82], [25, 8]),
  downhill: road([8, 12], [92, 58]),
  uphill: road([8, 58], [92, 12]),
  hill: road(...curve(50, 60, 42, 50, 180, 360)),
  valley: road(...curve(50, 10, 42, 50, 180, 0)),
  steps: road([8, 60], [8, 44], [34, 44], [34, 28], [62, 28], [62, 12], [92, 12]),
  zigzag: road([6, 58], [28, 12], [50, 58], [72, 12], [94, 58]),
  waves: road(...waves),
  loop: road([6, 58], ...curve(50, 32, 24, 24, 90, -270), [94, 58]),
  spiral: road(...spiral),
  circle: road(...curve(50, 35, 28, 28, -90, 270)),
  square: road([24, 9], [76, 9], [76, 61], [24, 61], [24, 9]),
  triangle: road([50, 7], [84, 61], [16, 61], [50, 7]),
  heart: road(
    [50, 22],
    ...curve(65, 21, 15, 13, 180, 380),
    [50, 63],
    ...curve(35, 21, 15, 13, 160, 360),
  ),
  '0': sign(curve(25, 35, 17, 27, -90, -450)),
  '1': sign([
    [14, 20],
    [27, 8],
    [27, 62],
  ]),
  '2': sign([...curve(25, 22, 16, 14, 190, 385), [9, 62], [43, 62]]),
  '3': sign([...curve(23, 21, 15, 13, 200, 450), ...curve(23, 48, 17, 14, -90, 140)]),
  '4': sign(
    [
      [30, 8],
      [8, 44],
      [44, 44],
    ],
    [
      [32, 26],
      [32, 64],
    ],
  ),
  '5': sign([[38, 8], [14, 8], [12, 31], ...curve(24, 45, 18, 17, -130, 140)]),
  '6': sign([[35, 8], [20, 20], ...curve(26, 46, 15, 17, 180, -180)]),
  '7': sign([
    [8, 10],
    [42, 10],
    [20, 62],
  ]),
  '8': sign([...curve(25, 21, 13, 13, 90, -270), ...curve(25, 49, 16, 15, -90, 270)]),
  '9': sign([...curve(25, 23, 15, 15, 0, -360), [36, 62]]),
  I: sign([
    [25, 8],
    [25, 62],
  ]),
  L: sign([
    [14, 8],
    [14, 62],
    [42, 62],
  ]),
  V: sign([
    [8, 8],
    [25, 62],
    [42, 8],
  ]),
  T: sign(
    [
      [8, 10],
      [42, 10],
    ],
    [
      [25, 10],
      [25, 62],
    ],
  ),
  O: sign(curve(25, 35, 20, 27, -90, -450)),
  C: sign(curve(28, 35, 19, 27, -50, -310)),
  M: sign([
    [7, 62],
    [10, 8],
    [25, 42],
    [40, 8],
    [43, 62],
  ]),
  A: sign(
    [
      [25, 8],
      [8, 62],
    ],
    [
      [25, 8],
      [42, 62],
    ],
    [
      [15, 42],
      [35, 42],
    ],
  ),
  P: sign(
    [
      [14, 8],
      [14, 62],
    ],
    [[14, 8], ...curve(24, 23, 17, 15, -90, 90), [14, 38]],
  ),
  E: sign(
    [
      [40, 8],
      [13, 8],
      [13, 62],
      [40, 62],
    ],
    [
      [13, 35],
      [34, 35],
    ],
  ),
} as const satisfies Record<string, Strokes>;
