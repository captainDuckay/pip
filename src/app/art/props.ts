import { Bitmap, PATTERNS } from '@captainduckay/relief';
import { PICTURE_SIDE } from './constants';
import { Drawing } from './drawing';
import { Print } from './models';
import { picture } from './pictures';
import { box, curve, oval, polygon, stroke } from './shapes';
import { PictureName, Point } from './types';

const printOf = ({ bitmap, shape }: Drawing): Print => ({ tiles: bitmap, shape });

const memo = <Key>(draw: (key: Key) => Print): ((key: Key) => Print) => {
  const drawn = new Map<Key, Print>();
  return (key) => {
    const known = drawn.get(key) ?? draw(key);
    drawn.set(key, known);
    return known;
  };
};

/** A bucket standing on its rim, to hide under. */
export const BUCKET: Print = printOf(
  new Drawing(PICTURE_SIDE)
    .outline(polygon([7, 4], [25, 4], [29, 28], [3, 28]))
    .outline(box(1, 26, 30, 5.5, 2))
    .ink(stroke(1.6, ...curve(16, 9, 7, 9, 180, 0)))
    .ink(oval(9, 9, 1.8), oval(23, 9, 1.8)),
);

/** A pot of paint, open at the top. */
export const POT: Print = printOf(
  new Drawing(PICTURE_SIDE)
    .ink(stroke(1.6, ...curve(16, 10, 13, 9, 180, 360)))
    .outline(box(3, 9, 26, 21, 3))
    .outline(oval(16, 11, 13, 4))
    .ink(box(8, 11, 4, 9, 2), box(14, 11, 3, 5, 1.5)),
);

/** A tick: the child says when it is done. */
export const TICK: Print = printOf(
  new Drawing(PICTURE_SIDE)
    .outline(oval(16, 16, 15.5))
    .ink(stroke(4.5, [9, 17], [14, 22], [23, 10])),
);

/** The empty place in a row. */
export const gapPrint = memo((side: number): Print => {
  const frame = new Bitmap(side, side).frameRound(0, 0, side, side, 4, 1);
  return {
    tiles: frame.maskPattern(0, 0, side, side, PATTERNS.gray),
    shape: new Bitmap(side, side).fillRound(0, 0, side, side, 4),
  };
});

const CARD_SIDE = 46;

const blankCard = (): { tiles: Bitmap; shape: Bitmap } => ({
  tiles: new Bitmap(CARD_SIDE, CARD_SIDE).frameRound(0, 0, CARD_SIDE, CARD_SIDE, 5, 1),
  shape: new Bitmap(CARD_SIDE, CARD_SIDE).fillRound(0, 0, CARD_SIDE, CARD_SIDE, 5),
});

function drawCardBack(): Print {
  const { tiles, shape } = blankCard();
  const egg = picture('egg', 24).shape;
  tiles
    .fillRound(3, 3, CARD_SIDE - 6, CARD_SIDE - 6, 3)
    .maskPattern(3, 3, CARD_SIDE - 6, CARD_SIDE - 6, PATTERNS.gray)
    .frameRound(3, 3, CARD_SIDE - 6, CARD_SIDE - 6, 3, 1)
    .blit(egg.dilate(1), 10, 10, 'clear')
    .blit(egg, 11, 11);
  return { tiles, shape };
}

export const CARD_BACK: Print = drawCardBack();

/** A picture on a playing card. */
export const cardFront = memo((name: PictureName): Print => {
  const { tiles, shape } = blankCard();
  const margin = (CARD_SIDE - PICTURE_SIDE) / 2;
  tiles.blit(picture(name).tiles, margin, margin);
  return { tiles, shape };
});

const CRACKS: readonly (readonly Point[])[] = [
  [
    [16, 3.5],
    [14, 7],
    [18, 9],
    [15, 13],
  ],
  [
    [15, 13],
    [20, 15],
    [18, 19],
    [23, 21],
  ],
  [
    [4, 17],
    [9, 15],
    [12, 19],
    [15, 13],
  ],
];

const EGG_SIDE = 64;

/** An egg about to hatch, with more cracks the more often it has been tapped. */
export const eggPrint = memo((cracks: number): Print => {
  const egg = new Drawing(EGG_SIDE).outline((x, y) => oval(16, 18, 11, y < 18 ? 16 : 12)(x, y));
  egg.ink(oval(11, 22, 1.4), oval(20, 8, 1.2), oval(20, 25, 1.6), oval(13, 9, 0.9));
  for (const crack of CRACKS.slice(0, cracks)) egg.ink(stroke(1.1, ...crack));
  return printOf(egg);
});

export const EGG_CRACKS = CRACKS.length;

/** The lower half of the shell, for what has hatched to sit in. */
export const SHELL: Print = printOf(
  new Drawing(EGG_SIDE).outline(
    polygon(
      [5, 18],
      [9, 21],
      [12, 17],
      [16, 21],
      [20, 17],
      [23, 21],
      [27, 18],
      [26, 24],
      [22, 28.5],
      [16, 30],
      [10, 28.5],
      [6, 24],
    ),
  ),
);

/** On to the next thing. */
export const GO: Print = printOf(
  new Drawing(PICTURE_SIDE).outline(oval(16, 16, 15.5)).ink(polygon([11, 7], [25, 16], [11, 25])),
);
