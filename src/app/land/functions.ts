import { Bitmap, textBitmap } from '@captainduckay/relief';
import { Drawing } from '../art/drawing';
import { FIGURE_SHAPES } from '../art/figures';
import { Print } from '../art/models';
import { edgeOf } from '../cards/functions';
import { Arrangement, Place } from '../fit/models';

const STONE_SIDE = 40;
const STEP_X = 54;
const STEP_Y = 56;
/** Every other stone stands lower, so the path winds. */
const WINDING = 10;

/** Stones along a path that turns back at the end of each row. */
export function pathOfStones(count: number, columns: number): Arrangement {
  const rows = Math.ceil(count / columns);
  const winding = columns > 2 ? WINDING : 0;
  return {
    width: columns * STEP_X - (STEP_X - STONE_SIDE),
    height: rows * STEP_Y - (STEP_Y - STONE_SIDE) + winding,
    places: Array.from({ length: count }, (_, i) => {
      const row = Math.floor(i / columns);
      const inRow = i % columns;
      const column = row % 2 ? columns - 1 - inRow : inRow;
      return { x: column * STEP_X, y: row * STEP_Y + (column % 2 ? winding : 0) };
    }),
  };
}

const DOT_STEP = 6;

/** Dots from the middle of each stone to the middle of the next. */
export function drawPath({ width, height, places }: Arrangement): Bitmap {
  const path = new Bitmap(width, height);
  const middle = ({ x, y }: Place) => [x + STONE_SIDE / 2, y + STONE_SIDE / 2] as const;
  for (let i = 1; i < places.length; i++) {
    const [fromX, fromY] = middle(places[i - 1]);
    const [toX, toY] = middle(places[i]);
    const steps = Math.round(Math.hypot(toX - fromX, toY - fromY) / DOT_STEP);
    for (let step = 0; step < steps; step++) {
      const share = step / steps;
      const x = Math.round(fromX + (toX - fromX) * share);
      const y = Math.round(fromY + (toY - fromY) * share);
      path.fillRect(x - 1, y - 1, 2, 2);
    }
  }
  return path;
}

/** The egg of a level that has not hatched, with its number on it. */
export function eggOfLevel(number: number, isOpen: boolean): Print {
  const { bitmap, shape } = new Drawing(STONE_SIDE).outline(FIGURE_SHAPES.egg);
  const digits = textBitmap(`${number}`).scale(number > 9 ? 1 : 2);
  const tiles = isOpen ? bitmap : edgeOf(shape);
  tiles.blit(
    digits,
    Math.floor((STONE_SIDE - digits.width) / 2),
    Math.floor((STONE_SIDE - digits.height) / 2) + 3,
  );
  return { tiles: isOpen ? tiles : tiles.quieten(0, 0, STONE_SIDE, STONE_SIDE), shape };
}
