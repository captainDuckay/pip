import { FriendName, PictureName } from '../art/types';
import { ColourName } from '../cards/types';
import { ANIMALS, FOOD, MIXES, SINGERS } from './constants';
import { between, climbTo, pick, shuffled, take } from './functions';
import { Ask, Climb, Deal, TracePathName } from './types';

/** Enough left over that running out never tells the child when to stop. */
const SPARE_FOOD = 2;

const HUNGRY = [
  'bear',
  'rabbit',
  'monkey',
  'pig',
  'mouse',
  'elephant',
  'cow',
  'hedgehog',
] as const satisfies FriendName[];

/** Give the bear three apples. */
export const feed =
  ({ least = 1, most, guided }: { least?: number; most: Climb; guided: boolean }): Deal =>
  ({ random }, climb) => {
    const friend = pick(HUNGRY, random);
    const food = pick(FOOD, random);
    const count = between(least, climbTo(most, climb), random);
    return {
      kind: 'feed',
      ask: { ask: 'feed', friend, food, count },
      friend,
      food,
      count,
      offered: count + SPARE_FOOD,
      guided,
    };
  };

/** Find two that are the same, until there are none left. */
export const pairs =
  ({ among, pairs: count }: { among: readonly PictureName[]; pairs: Climb }): Deal =>
  ({ random }, climb) => {
    const names = take(among, climbTo(count, climb), random);
    return {
      kind: 'pairs',
      ask: { ask: 'pairs' },
      cards: shuffled([...names, ...names], random),
    };
  };

/** Where is the mouse? It hid under a bucket, and then the buckets moved. */
export const hide =
  ({ buckets, swaps }: { buckets: Climb; swaps: Climb }): Deal =>
  ({ random }, climb) => {
    const friend = pick(ANIMALS, random);
    const count = climbTo(buckets, climb);
    const places = Array.from({ length: count }, (_, i) => i);
    return {
      kind: 'hide',
      ask: { ask: 'hide', friend },
      friend,
      buckets: count,
      under: pick(places, random),
      swaps: Array.from({ length: climbTo(swaps, climb) }, () => {
        const [one, other] = take(places, 2, random);
        return [one, other] as const;
      }),
    };
  };

/** Pictures that a paint suits, and a few it surprises. */
const PAINT_SUBJECTS: Readonly<Record<string, readonly PictureName[]>> = {
  orange: ['carrot', 'fish', 'cat', 'butterfly'],
  green: ['frog', 'leaf', 'turtle', 'cactus'],
  purple: ['umbrella', 'butterfly', 'balloon', 'fish'],
  pink: ['pig', 'flower', 'icecream', 'elephant'],
};

const BASIC_PAINTS: readonly ColourName[] = ['red', 'yellow', 'blue', 'white'];

/** Paint the frog green. With only the two right pots at first, so the first mix is a discovery. */
export const paint =
  ({ pots }: { pots: Climb }): Deal =>
  ({ random }, climb) => {
    const [one, other, goal] = pick(MIXES, random);
    const picture = pick(PAINT_SUBJECTS[goal], random);
    const spare = BASIC_PAINTS.filter((colour) => colour !== one && colour !== other);
    return {
      kind: 'mix',
      ask: { ask: 'paint', picture, colour: goal },
      picture,
      goal,
      pots: shuffled([one, other, ...take(spare, climbTo(pots, climb) - 2, random)], random),
    };
  };

/** Listen, and play it back. */
export const echo =
  ({ singers, notes }: { singers: 2 | 3 | 4 | 5; notes: Climb }): Deal =>
  ({ random }, climb) => ({
    kind: 'echo',
    ask: { ask: 'echo' },
    singers: SINGERS.slice(0, singers),
    tune: Array.from({ length: climbTo(notes, climb) }, () => Math.floor(random() * singers)),
  });

const WALKED: ReadonlySet<TracePathName> = new Set([
  'across',
  'back',
  'down',
  'up',
  'downhill',
  'uphill',
  'hill',
  'valley',
  'steps',
  'zigzag',
  'waves',
  'loop',
  'spiral',
]);

function askToTrace(path: TracePathName): Ask {
  if (WALKED.has(path)) return { ask: 'walk' };
  switch (path) {
    case 'circle':
    case 'square':
    case 'triangle':
    case 'heart':
      return { ask: 'draw', figure: path };
    default:
      return { ask: 'write', sign: path };
  }
}

/** Follow a path with a finger. `reach` is how far the finger may stray. */
export const trace =
  ({ paths, reach }: { paths: readonly TracePathName[]; reach: Climb }): Deal =>
  ({ random }, climb) => {
    const path = pick(paths, random);
    return { kind: 'trace', ask: askToTrace(path), path, reach: climbTo(reach, climb) };
  };
