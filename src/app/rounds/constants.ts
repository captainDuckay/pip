import type { FigureName, FriendName, PictureName, ThingName } from '../art/types';
import type { ColourName } from '../cards/types';
import type { Home } from './models';
import type { Pair } from './types';

export const PETS = ['cat', 'dog', 'rabbit', 'fish', 'mouse'] as const satisfies FriendName[];

export const FARM = ['cow', 'pig', 'sheep', 'horse', 'duck', 'hen'] as const satisfies FriendName[];

export const WILD = [
  'lion',
  'elephant',
  'giraffe',
  'monkey',
  'bear',
  'fox',
  'penguin',
] as const satisfies FriendName[];

export const SMALL_ONES = [
  'frog',
  'owl',
  'hedgehog',
  'turtle',
  'bee',
  'butterfly',
  'snail',
  'crab',
  'whale',
] as const satisfies FriendName[];

export const ANIMALS: readonly FriendName[] = [...PETS, ...FARM, ...WILD, ...SMALL_ONES];

export const FOOD = [
  'apple',
  'banana',
  'strawberry',
  'pear',
  'carrot',
  'cake',
  'icecream',
  'cheese',
] as const satisfies ThingName[];

export const VEHICLES = [
  'car',
  'bus',
  'train',
  'boat',
  'plane',
  'rocket',
] as const satisfies ThingName[];

export const CLOTHES = ['hat', 'shoe', 'sock', 'shirt'] as const satisfies ThingName[];

export const HOME = [
  'cup',
  'umbrella',
  'key',
  'bed',
  'bell',
  'drum',
  'ball',
  'balloon',
] as const satisfies ThingName[];

export const OUTDOORS: readonly PictureName[] = [
  'sun',
  'moon',
  'star',
  'cloud',
  'tree',
  'flower',
  'mushroom',
  'leaf',
  'house',
];

export const EVERYTHING: readonly PictureName[] = [
  ...ANIMALS,
  ...FOOD,
  ...VEHICLES,
  ...CLOTHES,
  ...HOME,
  ...OUTDOORS,
];

export const FIRST_FIGURES = [
  'circle',
  'square',
  'triangle',
  'star',
  'heart',
] as const satisfies FigureName[];

export const ALL_FIGURES = [
  ...FIRST_FIGURES,
  'moon',
  'diamond',
  'cross',
  'egg',
  'rectangle',
] as const satisfies FigureName[];

/** Pictures with room for paint between their lines. */
export const PAINTABLE: readonly PictureName[] = [
  'balloon',
  'car',
  'fish',
  'bus',
  'shirt',
  'butterfly',
  'flower',
  'cup',
  'sock',
  'boat',
];

export const FIRST_COLOURS = [
  'red',
  'blue',
  'yellow',
  'green',
] as const satisfies readonly ColourName[];

export const ALL_COLOURS = [
  ...FIRST_COLOURS,
  'orange',
  'purple',
  'pink',
] as const satisfies readonly ColourName[];

/** What two paints make together. */
export const MIXES: readonly (readonly [ColourName, ColourName, ColourName])[] = [
  ['red', 'yellow', 'orange'],
  ['blue', 'yellow', 'green'],
  ['red', 'blue', 'purple'],
  ['red', 'white', 'pink'],
];

/** Things that have a trait, and things that plainly do not. What a child could argue for is in neither. */
export const TRAITS = {
  fly: {
    yes: ['owl', 'bee', 'butterfly', 'plane', 'rocket'],
    no: ['dog', 'cow', 'car', 'elephant', 'snail', 'shoe', 'pig', 'horse', 'bed'],
  },
  swim: {
    yes: ['fish', 'whale', 'duck', 'frog', 'turtle'],
    no: ['giraffe', 'owl', 'hen', 'bee', 'cat', 'snail', 'butterfly', 'sheep'],
  },
  eat: {
    yes: FOOD,
    no: ['shoe', 'car', 'key', 'bell', 'ball', 'sock', 'boat', 'house'],
  },
  wear: {
    yes: CLOTHES,
    no: ['apple', 'bus', 'cow', 'cake', 'drum', 'tree', 'cup', 'key'],
  },
  ride: {
    yes: VEHICLES,
    no: ['banana', 'sock', 'cat', 'flower', 'cup', 'hat', 'bell', 'cloud'],
  },
  sky: {
    yes: ['sun', 'moon', 'star', 'cloud'],
    no: ['pig', 'shoe', 'bed', 'car', 'mushroom', 'cup', 'carrot', 'crab'],
  },
  cold: {
    yes: ['icecream', 'snowman', 'snowflake'],
    no: ['sun', 'cat', 'bed', 'hat', 'banana', 'sheep', 'car', 'flower'],
  },
  sound: {
    yes: ['bell', 'drum'],
    no: ['apple', 'shoe', 'cloud', 'leaf', 'cheese', 'sock', 'key', 'cup'],
  },
} as const satisfies Record<
  string,
  { readonly yes: readonly PictureName[]; readonly no: readonly PictureName[] }
>;

/** Friends whose call a child knows. */
export const CALLERS = [
  'cow',
  'cat',
  'dog',
  'pig',
  'sheep',
  'duck',
  'hen',
  'horse',
  'mouse',
  'frog',
  'owl',
  'lion',
  'bee',
] as const satisfies FriendName[];

/** Friends that sing in the band, from the lowest voice to the highest. */
export const SINGERS = ['bear', 'cow', 'cat', 'duck', 'mouse'] as const satisfies FriendName[];

export const COMPANIONS: readonly Pair[] = [
  ['rabbit', 'carrot'],
  ['mouse', 'cheese'],
  ['monkey', 'banana'],
  ['hen', 'egg'],
  ['bee', 'flower'],
  ['sock', 'shoe'],
  ['leaf', 'tree'],
  ['key', 'house'],
  ['umbrella', 'cloud'],
  ['moon', 'star'],
  ['penguin', 'snowflake'],
  ['crab', 'shell'],
];

/** Things that go with nothing in {@link COMPANIONS}. */
export const STRANGERS: readonly PictureName[] = [
  'bell',
  'drum',
  'cup',
  'rocket',
  'boat',
  'cactus',
  'bed',
  'train',
];

export const HOMES: readonly Home[] = [
  { home: 'basket', things: FOOD },
  { home: 'garage', things: ['car', 'bus'] },
  { home: 'cupboard', things: CLOTHES },
  { home: 'barn', things: FARM },
];
