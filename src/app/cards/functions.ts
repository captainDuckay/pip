import { Bitmap, PATTERNS, QUIET_INK, textBitmap } from '@captainduckay/relief';
import { Print } from '../art/models';
import { picture } from '../art/pictures';
import { Mood, Point } from '../art/types';
import { CARD_SIDES, PUZZLE_SIDE } from './constants';
import { DotsCard, GroupCard, PartCard, PictureCard, TowerCard } from './models';
import { Card } from './types';

/** Only the tiles along the edge of a shape. */
export function edgeOf(shape: Bitmap): Bitmap {
  const edge = new Bitmap(shape.width, shape.height);
  for (let y = 0; y < shape.height; y++) {
    for (let x = 0; x < shape.width; x++) {
      const deep =
        shape.get(x - 1, y) && shape.get(x + 1, y) && shape.get(x, y - 1) && shape.get(x, y + 1);
      if (shape.get(x, y) && !deep) edge.set(x, y);
    }
  }
  return edge;
}

/** Half of the tiles of a drawing, in a checkerboard. */
export function dithered(source: Bitmap): Bitmap {
  const { width, height } = source;
  return new Bitmap(width, height)
    .blit(source, 0, 0, 'copy')
    .maskPattern(0, 0, width, height, PATTERNS.gray);
}

function crop(source: Bitmap, left: number, top: number, width: number, height: number): Bitmap {
  const part = new Bitmap(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (source.get(left + x, top + y)) part.set(x, y);
    }
  }
  return part;
}

function turnedOver(source: Bitmap): Bitmap {
  const turned = new Bitmap(source.width, source.height);
  turned.data.set(Uint8Array.from(source.data).reverse());
  return turned;
}

const block = (width: number, height: number): Bitmap =>
  new Bitmap(width, height).fillRect(0, 0, width, height);

function printPicture(card: PictureCard, mood: Mood): Print {
  const print = picture(card.picture, CARD_SIDES[card.size ?? 3], mood);
  const { tiles, shape } = print;
  if (card.look === 'shadow') return { tiles: dithered(shape).blit(edgeOf(shape), 0, 0), shape };
  if (card.look === 'hole') return { tiles: edgeOf(shape), shape };
  return card.upsideDown ? { tiles: turnedOver(tiles), shape: turnedOver(shape) } : print;
}

const DIE_SIDE = 34;
const DIE_ROUND = 6;
const PIP_RADIUS = 3;

const blankDie = (side = DIE_SIDE, line = 2): Print => ({
  tiles: new Bitmap(side, side).frameRound(0, 0, side, side, DIE_ROUND, line),
  shape: new Bitmap(side, side).fillRound(0, 0, side, side, DIE_ROUND),
});

const L = 0.24;
const M = 0.5;
const R = 0.76;

/** Where the dots of each number lie, as shares of the side: a die up to six, then rows. */
const PIP_PLACES: readonly (readonly Point[])[] = [
  [],
  [[M, M]],
  [
    [L, L],
    [R, R],
  ],
  [
    [L, L],
    [M, M],
    [R, R],
  ],
  [
    [L, L],
    [R, L],
    [L, R],
    [R, R],
  ],
  [
    [L, L],
    [R, L],
    [M, M],
    [L, R],
    [R, R],
  ],
  [
    [L, L],
    [R, L],
    [L, M],
    [R, M],
    [L, R],
    [R, R],
  ],
  [
    [L, L],
    [R, L],
    [L, M],
    [M, M],
    [R, M],
    [L, R],
    [R, R],
  ],
  [
    [L, L],
    [M, L],
    [R, L],
    [L, M],
    [R, M],
    [L, R],
    [M, R],
    [R, R],
  ],
  [
    [L, L],
    [M, L],
    [R, L],
    [L, M],
    [M, M],
    [R, M],
    [L, R],
    [M, R],
    [R, R],
  ],
];

function printDots({ count }: DotsCard): Print {
  const die = blankDie();
  for (const [x, y] of PIP_PLACES[count]) {
    die.tiles.disc(Math.round(x * DIE_SIDE), Math.round(y * DIE_SIDE), PIP_RADIUS);
  }
  return die;
}

function printDigit(count: number): Print {
  const scale = count > 9 ? 2 : 3;
  const digit = textBitmap(`${count}`).scale(scale);
  const die = blankDie();
  die.tiles.blit(
    digit,
    Math.floor((DIE_SIDE - digit.width) / 2),
    Math.floor((DIE_SIDE - digit.height) / 2) + scale,
  );
  return die;
}

const GROUP_ITEM_SIDE = 16;
const GROUP_STEP = 18;
const GROUP_MARGIN = 4;
const GROUP_COLUMNS = 3;
const GROUP_SIDE = GROUP_COLUMNS * GROUP_STEP + 2 * GROUP_MARGIN - 2;

function printGroup({ picture: name, count }: GroupCard): Print {
  const group = blankDie(GROUP_SIDE, 1);
  const item = picture(name, GROUP_ITEM_SIDE).tiles;
  const rows = Math.ceil(count / GROUP_COLUMNS);
  const start = (items: number) => Math.floor((GROUP_SIDE - items * GROUP_STEP + 2) / 2);
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / GROUP_COLUMNS);
    const inRow = Math.min(GROUP_COLUMNS, count - row * GROUP_COLUMNS);
    group.tiles.blit(
      item,
      start(inRow) + (i % GROUP_COLUMNS) * GROUP_STEP,
      start(rows) + row * GROUP_STEP,
    );
  }
  return group;
}

const BLOCK_WIDTH = 16;
const BLOCK_HEIGHT = 8;

function printTower({ blocks, look }: TowerCard): Print {
  const height = blocks * BLOCK_HEIGHT;
  const shape = block(BLOCK_WIDTH, height);
  if (look === 'hole') return { tiles: edgeOf(shape), shape };
  const tiles = new Bitmap(BLOCK_WIDTH, height);
  for (let i = 0; i < blocks; i++) {
    tiles.frameRound(0, i * BLOCK_HEIGHT, BLOCK_WIDTH, BLOCK_HEIGHT, 1, 1);
    if (i % 2) tiles.fillRect(2, i * BLOCK_HEIGHT + 2, BLOCK_WIDTH - 4, BLOCK_HEIGHT - 4);
  }
  return { tiles, shape };
}

const WAGON_WIDTH = 15;
const TRAIN_HEIGHT = 20;

function printTrain(wagons: number): Print {
  const engine = picture('train', TRAIN_HEIGHT);
  const width = wagons * WAGON_WIDTH + TRAIN_HEIGHT;
  const tiles = new Bitmap(width, TRAIN_HEIGHT);
  const shape = new Bitmap(width, TRAIN_HEIGHT);
  for (let i = 0; i < wagons; i++) {
    const left = i * WAGON_WIDTH;
    tiles.frameRound(left, 5, WAGON_WIDTH - 3, 10, 1, 1);
    if (i % 2) tiles.fillRect(left + 2, 7, WAGON_WIDTH - 7, 6);
    tiles.disc(left + 3, 17, 2).disc(left + WAGON_WIDTH - 6, 17, 2);
    tiles.hline(left + WAGON_WIDTH - 3, 13, 3);
    shape.fillRect(left, 5, WAGON_WIDTH, 12);
  }
  shape.blit(tiles, 0, 0).blit(engine.shape, wagons * WAGON_WIDTH, 0);
  tiles.blit(engine.tiles, wagons * WAGON_WIDTH, 0);
  return { tiles, shape };
}

function printPart(card: PartCard): Print {
  const width = PUZZLE_SIDE / card.columns;
  const height = PUZZLE_SIDE / card.rows;
  const shape = block(width, height);
  const frame = new Bitmap(width, height).frameRect(0, 0, width, height);
  if (card.look === 'empty') return { tiles: frame.quieten(0, 0, width, height), shape };
  const whole = picture(card.picture, PUZZLE_SIDE).tiles;
  const part = crop(whole, card.column * width, card.row * height, width, height);
  if (card.look === 'faint') {
    return { tiles: frame.blit(dithered(part), 0, 0).quieten(0, 0, width, height), shape };
  }
  return { tiles: part.blit(frame, 0, 0), shape };
}

/** Draws a card and the paper it is cut from. */
export function printCard(card: Card, mood: Mood = 'awake'): Print {
  switch (card.kind) {
    case 'picture':
      return printPicture(card, mood);
    case 'dots':
      return printDots(card);
    case 'digit':
      return printDigit(card.count);
    case 'group':
      return printGroup(card);
    case 'tower':
      return printTower(card);
    case 'train':
      return printTrain(card.wagons);
    case 'part':
      return printPart(card);
  }
}

/** Whether a card is a mark on the plane, such as a hole, rather than a thing on paper. */
export const isMark = (card: Card): boolean => 'look' in card && card.look !== undefined;

export const colourOf = (card: Card): PictureCard['colour'] =>
  card.kind === 'picture' ? card.colour : undefined;

export const pictureCard = (
  name: PictureCard['picture'],
  more: Omit<PictureCard, 'kind' | 'picture'> = {},
): PictureCard => ({ kind: 'picture', picture: name, ...more });

/** The same drawing, dithered and in quiet ink: something that is out of the game. */
export function faded({ tiles, shape }: Print): Print {
  const faint = dithered(tiles);
  faint.data.forEach((ink, i) => (faint.data[i] = ink ? QUIET_INK : 0));
  return { tiles: faint, shape };
}
