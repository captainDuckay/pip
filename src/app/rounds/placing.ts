import { FigureName, PictureName } from '../art/types';
import { pictureCard, printCard } from '../cards/functions';
import { PartCard } from '../cards/models';
import { CardSize, ColourName } from '../cards/types';
import { HOMES, PAINTABLE } from './constants';
import { climbTo, pick, shuffled, take } from './functions';
import { Piece, PlaceRound, Spot } from './models';
import { Climb, Deal } from './types';

interface Fitting {
  readonly among: readonly PictureName[];
  readonly pieces: Climb;
}

/** Put each shape in the hole it fits. */
export const shapes =
  ({ among, pieces }: { readonly among: readonly FigureName[]; readonly pieces: Climb }): Deal =>
  ({ random }, climb) => {
    const names = take(among, climbTo(pieces, climb), random);
    return {
      kind: 'place',
      ask: { ask: 'shapes' },
      seat: 'inside',
      spots: names.map((name, i) => ({ card: pictureCard(name, { look: 'hole' }), takes: i })),
      pieces: shuffled(
        names.map((name, i) => ({ card: pictureCard(name), goes: i })),
        random,
      ),
    };
  };

/** Shapes and holes of the same kind in different sizes. */
export const shapesBySize =
  ({ among, sizes }: { readonly among: readonly FigureName[]; readonly sizes: 2 | 3 }): Deal =>
  ({ random }) => {
    const name = pick(among, random);
    const used: readonly CardSize[] = sizes === 2 ? [1, 3] : [1, 2, 3];
    return {
      kind: 'place',
      ask: { ask: 'shapes' },
      seat: 'inside',
      spots: shuffled(
        used.map((size) => ({ card: pictureCard(name, { size, look: 'hole' }), takes: size })),
        random,
      ),
      pieces: shuffled(
        used.map((size) => ({ card: pictureCard(name, { size }), goes: size })),
        random,
      ),
    };
  };

/** Put everyone on their shadow. */
export const shadows =
  ({ among, pieces }: Fitting): Deal =>
  ({ random }, climb) => {
    const names = take(among, climbTo(pieces, climb), random);
    return {
      kind: 'place',
      ask: { ask: 'shadows' },
      seat: 'inside',
      spots: names.map((name, i) => ({ card: pictureCard(name, { look: 'shadow' }), takes: i })),
      pieces: shuffled(
        names.map((name, i) => ({ card: pictureCard(name), goes: i })),
        random,
      ),
    };
  };

const HAT_WEARERS: readonly PictureName[] = ['bear', 'cat', 'pig', 'penguin', 'monkey', 'owl'];

/** The big hat for the big bear, the small hat for the small one. */
export const hats =
  ({ sizes }: { readonly sizes: 2 | 3 }): Deal =>
  ({ random }) => {
    const wearer = pick(HAT_WEARERS, random);
    const used: readonly CardSize[] = sizes === 2 ? [1, 3] : [1, 2, 3];
    return {
      kind: 'place',
      ask: { ask: 'hats' },
      seat: 'above',
      spots: shuffled(
        used.map((size) => ({ card: pictureCard(wearer, { size }), takes: size })),
        random,
      ),
      pieces: shuffled(
        used.map((size) => ({ card: pictureCard('hat', { size }), goes: size })),
        random,
      ),
    };
  };

/** Blocks in a row, from the lowest to the tallest. */
export const inOrder =
  ({ pieces }: { readonly pieces: Climb }): Deal =>
  ({ random }, climb) => {
    const heights = Array.from({ length: climbTo(pieces, climb) }, (_, i) => i + 1);
    return {
      kind: 'place',
      ask: { ask: 'order' },
      seat: 'inside',
      spots: heights.map((blocks) => ({
        card: { kind: 'tower', blocks, look: 'hole' },
        takes: blocks,
      })),
      pieces: shuffled(
        heights.map((blocks) => ({ card: { kind: 'tower', blocks }, goes: blocks })),
        random,
      ),
    };
  };

const sameTiles = (one: PartCard, other: PartCard): boolean => {
  const [a, b] = [printCard(one).tiles.data, printCard(other).tiles.data];
  return a.length === b.length && a.every((ink, i) => ink === b[i]);
};

/** A picture cut into pieces. Pieces that look alike can take each other's place. */
export const puzzle =
  ({
    among,
    columns,
    rows,
    faint = true,
  }: {
    readonly among: readonly PictureName[];
    readonly columns: 1 | 2 | 3 | 4;
    readonly rows: 1 | 2 | 3 | 4;
    /** Shows the picture faintly where the pieces go. */
    readonly faint?: boolean;
  }): Deal =>
  ({ random }) => {
    const name = pick(among, random);
    const parts = Array.from({ length: columns * rows }, (_, i): PartCard => ({
      kind: 'part',
      picture: name,
      columns,
      rows,
      column: i % columns,
      row: Math.floor(i / columns),
    }));
    const placeOf = (part: PartCard): number => parts.findIndex((other) => sameTiles(other, part));
    return {
      kind: 'place',
      ask: { ask: 'puzzle', picture: name },
      seat: 'inside',
      columns,
      spots: parts.map((part) => ({
        card: { ...part, look: faint ? 'faint' : 'empty' },
        takes: placeOf(part),
      })),
      pieces: shuffled(
        parts.map((part) => ({ card: part, goes: placeOf(part) })),
        random,
      ),
    };
  };

const sorting = (spots: readonly Spot[], pieces: readonly Piece[]): PlaceRound => ({
  kind: 'place',
  ask: { ask: 'sort' },
  seat: 'swallowed',
  spots,
  pieces,
});

/** Food in the basket, clothes in the cupboard. */
export const tidy =
  ({ homes, pieces }: { readonly homes: 2 | 3; readonly pieces: Climb }): Deal =>
  ({ random }, climb) => {
    const used = take(HOMES, homes, random);
    const each = Math.ceil(climbTo(pieces, climb) / homes);
    return sorting(
      used.map(({ home }, i) => ({ card: pictureCard(home), takes: i })),
      shuffled(
        used.flatMap(({ things }, i) =>
          take(things, each, random).map((name) => ({ card: pictureCard(name), goes: i })),
        ),
        random,
      ),
    );
  };

/** Red things in the red basket. */
export const tidyByColour =
  ({
    colours,
    baskets,
    pieces,
  }: {
    readonly colours: readonly ColourName[];
    readonly baskets: 2 | 3;
    readonly pieces: Climb;
  }): Deal =>
  ({ random }, climb) => {
    const used = take(colours, baskets, random);
    const names = take(PAINTABLE, climbTo(pieces, climb), random);
    return sorting(
      used.map((colour, i) => ({ card: pictureCard('basket', { colour }), takes: i })),
      names.map((name, i) => ({
        card: pictureCard(name, { colour: used[i % baskets] }),
        goes: i % baskets,
      })),
    );
  };
