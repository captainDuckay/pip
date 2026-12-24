import { Bitmap, QUIET_INK } from '@captainduckay/relief';
import { Print } from './models';

const DOT_RADIUS = 4;
const DOT_STEP = 13;
const MARGIN = 5;
const HEIGHT = 2 * (DOT_RADIUS + MARGIN);

/** A strip with a ring for every step there is, filled in as they are taken. */
export function printSteps(steps: number, taken: number): Print {
  const width = 2 * MARGIN + (steps - 1) * DOT_STEP + 2 * DOT_RADIUS;
  const tiles = new Bitmap(width, HEIGHT);
  for (let i = 0; i < steps; i++) {
    const x = MARGIN + DOT_RADIUS + i * DOT_STEP;
    tiles.disc(x, HEIGHT / 2, DOT_RADIUS);
    if (i >= taken) tiles.disc(x, HEIGHT / 2, DOT_RADIUS - 1.5, 0);
  }
  return { tiles, shape: new Bitmap(width, HEIGHT).fillRound(0, 0, width, HEIGHT, HEIGHT / 2) };
}

const MARK_SIDE = 3;
const MARK_STEP = 5;

/** A small mark for every level of a land, solid where it is done. */
export function drawTally(marks: number, done: ReadonlySet<number>): Bitmap {
  const tally = new Bitmap(marks * MARK_STEP - (MARK_STEP - MARK_SIDE), MARK_SIDE);
  for (let i = 0; i < marks; i++) {
    const left = i * MARK_STEP;
    if (done.has(i)) tally.fillRect(left, 0, MARK_SIDE, MARK_SIDE);
    else tally.set(left + 1, 1, QUIET_INK);
  }
  return tally;
}
