import {
  byLength,
  bySize,
  companion,
  compare,
  countingOn,
  find,
  findAllOfColour,
  findBoth,
  findColour,
  findColouredThing,
  findNumber,
  howMany,
  oddOneOut,
  pattern,
  rhyme,
  whatIsGone,
  whoSays,
  withTrait,
} from '../rounds/choosing';
import {
  ALL_COLOURS,
  ALL_FIGURES,
  ANIMALS,
  CLOTHES,
  EVERYTHING,
  FARM,
  FIRST_COLOURS,
  FIRST_FIGURES,
  FOOD,
  HOME,
  OUTDOORS,
  PETS,
  SMALL_ONES,
  VEHICLES,
  WILD,
} from '../rounds/constants';
import {
  hats,
  inOrder,
  puzzle,
  shadows,
  shapes,
  shapesBySize,
  tidy,
  tidyByColour,
} from '../rounds/placing';
import { echo, feed, hide, paint, pairs, trace } from '../rounds/playing';
import { Deal } from '../rounds/types';
import { LEVELS_PER_LAND } from './constants';
import { Land, Level } from './models';

const USUAL_ROUNDS = 5;
const PARTY_ROUNDS = 6;

const level = (...deals: readonly Deal[]): Level => ({ rounds: USUAL_ROUNDS, deals });

/** For rounds that take a while, such as a puzzle. */
const longer = (rounds: number, ...deals: readonly Deal[]): Level => ({ rounds, deals });

/** Words: hear a name and find it. */
const meadow: Land = {
  name: 'meadow',
  hue: 150,
  cover: 'rabbit',
  friends: ['sheep', 'horse'],
  finds: ['flower', 'tree', 'mushroom', 'leaf', 'sun'],
  levels: [
    level(find({ among: [...PETS, ...FARM], cards: [2, 2] })),
    level(find({ among: [...PETS, ...FARM], cards: [2, 3] })),
    level(find({ among: FOOD, cards: [2, 3] })),
    level(find({ among: VEHICLES, cards: [2, 3] })),
    level(find({ among: WILD, cards: [3, 3] })),
    level(find({ among: [...CLOTHES, ...HOME], cards: [3, 4] })),
    level(withTrait({ traits: ['eat', 'wear', 'ride'], cards: [2, 3] })),
    level(find({ among: [...OUTDOORS, ...SMALL_ONES], cards: [3, 4] })),
    level(findBoth({ among: ANIMALS, cards: [3, 4] })),
    level(withTrait({ traits: ['fly', 'swim', 'sky', 'cold'], cards: [3, 4] })),
    level(find({ among: EVERYTHING, cards: [4, 6] })),
    level(findBoth({ among: EVERYTHING, cards: [4, 6] })),
  ],
};

/** Shapes: what fits where. */
const beach: Land = {
  name: 'beach',
  hue: 82,
  cover: 'star',
  friends: ['crab', 'turtle'],
  finds: ['shell', 'boat', 'sun', 'umbrella', 'star'],
  levels: [
    level(shapes({ among: ['circle', 'square', 'star'], pieces: [1, 2] })),
    level(shapes({ among: FIRST_FIGURES, pieces: [2, 2] })),
    level(find({ among: FIRST_FIGURES, cards: [2, 3] })),
    level(shapes({ among: FIRST_FIGURES, pieces: [2, 3] })),
    level(shadows({ among: [...PETS, ...FARM], pieces: [2, 3] })),
    level(shapesBySize({ among: FIRST_FIGURES, sizes: 2 })),
    level(shapes({ among: ALL_FIGURES, pieces: [3, 4] })),
    level(shadows({ among: [...VEHICLES, ...FOOD], pieces: [3, 3] })),
    level(find({ among: ALL_FIGURES, cards: [3, 5] })),
    level(shapesBySize({ among: ALL_FIGURES, sizes: 3 })),
    level(shadows({ among: ANIMALS, pieces: [3, 4] })),
    level(
      shapes({ among: ALL_FIGURES, pieces: [4, 5] }),
      shadows({ among: EVERYTHING, pieces: [4, 5] }),
    ),
  ],
};

/** Numbers: how many, more, and when to stop. */
const orchard: Land = {
  name: 'orchard',
  hue: 118,
  cover: 'apple',
  friends: ['hedgehog', 'bee'],
  finds: ['tree', 'apple', 'pear', 'basket', 'flower'],
  levels: [
    level(feed({ most: [1, 2], guided: true })),
    level(feed({ most: [2, 3], guided: true })),
    level(howMany({ most: [2, 3], cards: [2, 2], answer: 'dots' })),
    level(compare({ asks: ['most'], cards: [2, 2], apart: [5, 3] })),
    level(feed({ most: [2, 3], guided: false })),
    level(howMany({ most: [3, 5], cards: [2, 3], answer: 'dots' })),
    level(feed({ least: 2, most: [3, 5], guided: true })),
    level(findNumber({ most: [3, 5], cards: [2, 3] })),
    level(compare({ asks: ['most', 'fewest'], cards: [2, 3], apart: [4, 2] })),
    level(feed({ least: 2, most: [4, 5], guided: false })),
    level(howMany({ most: [4, 6], cards: [3, 3], answer: 'digit' })),
    level(
      feed({ least: 4, most: [6, 9], guided: false }),
      findNumber({ most: [9, 9], cards: [3, 4] }),
    ),
  ],
};

/** Colours: their names, and what they make together. */
const balloons: Land = {
  name: 'balloons',
  hue: 235,
  cover: 'balloon',
  friends: ['butterfly', 'elephant'],
  finds: ['balloon', 'cloud', 'plane', 'sun', 'rocket'],
  levels: [
    level(findColour({ colours: ['red', 'blue', 'yellow'], cards: [2, 2] })),
    level(findColour({ colours: FIRST_COLOURS, cards: [2, 3] })),
    level(findColour({ colours: FIRST_COLOURS, cards: [3, 4], among: ['car', 'fish', 'shirt'] })),
    level(findAllOfColour({ colours: FIRST_COLOURS, cards: [4, 5] })),
    level(paint({ pots: [2, 2] })),
    level(findColour({ colours: ALL_COLOURS, cards: [3, 5] })),
    level(findColouredThing({ colours: FIRST_COLOURS, cards: [3, 3] })),
    level(tidyByColour({ colours: FIRST_COLOURS, baskets: 2, pieces: [2, 4] })),
    level(paint({ pots: [2, 3] })),
    level(findAllOfColour({ colours: ALL_COLOURS, cards: [6, 8], among: ['balloon', 'fish'] })),
    level(findColouredThing({ colours: ALL_COLOURS, cards: [4, 6] })),
    level(
      paint({ pots: [3, 4] }),
      tidyByColour({ colours: ALL_COLOURS, baskets: 3, pieces: [4, 6] }),
    ),
  ],
};

/** Sizes: big, small and everything between. */
const wood: Land = {
  name: 'wood',
  hue: 48,
  cover: 'bear',
  friends: ['bear', 'fox'],
  finds: ['fir', 'mushroom', 'leaf', 'house', 'tree'],
  levels: [
    level(bySize({ contrasts: ['biggest'] })),
    level(bySize({ contrasts: ['smallest'] })),
    level(hats({ sizes: 2 })),
    level(bySize({ contrasts: ['biggest', 'smallest'] })),
    level(byLength({ contrasts: ['tallest'], cards: [2, 3] })),
    level(inOrder({ pieces: [2, 3] })),
    level(byLength({ contrasts: ['longest', 'shortest'], cards: [2, 3] })),
    level(hats({ sizes: 3 })),
    level(bySize({ contrasts: ['biggest', 'middle', 'smallest'] })),
    level(inOrder({ pieces: [3, 5] })),
    level(byLength({ contrasts: ['tallest', 'lowest', 'longest', 'shortest'], cards: [3, 4] })),
    level(inOrder({ pieces: [5, 6] }), hats({ sizes: 3 })),
  ],
};

/** Memory: what was where. */
const night: Land = {
  name: 'night',
  hue: 280,
  dusk: true,
  cover: 'moon',
  friends: ['owl', 'mouse'],
  finds: ['moon', 'star', 'cloud', 'bed', 'house'],
  levels: [
    level(hide({ buckets: [2, 2], swaps: [0, 0] })),
    level(hide({ buckets: [2, 3], swaps: [0, 0] })),
    longer(3, pairs({ among: ANIMALS, pairs: [2, 2] })),
    level(whatIsGone({ among: ANIMALS, cards: [2, 3] })),
    level(hide({ buckets: [2, 2], swaps: [1, 1] })),
    longer(3, pairs({ among: [...FOOD, ...VEHICLES], pairs: [2, 3] })),
    level(hide({ buckets: [3, 3], swaps: [1, 1] })),
    level(whatIsGone({ among: EVERYTHING, cards: [3, 4] })),
    longer(2, pairs({ among: ANIMALS, pairs: [3, 4] })),
    level(hide({ buckets: [3, 3], swaps: [2, 3] })),
    level(whatIsGone({ among: EVERYTHING, cards: [4, 5] })),
    longer(2, pairs({ among: EVERYTHING, pairs: [5, 6] })),
  ],
};

/** Patterns: what comes next. */
const river: Land = {
  name: 'river',
  hue: 195,
  cover: 'frog',
  friends: ['frog', 'duck'],
  finds: ['fish', 'boat', 'leaf', 'shell', 'cloud'],
  levels: [
    level(pattern({ rules: ['AB'], looks: ['figures'] })),
    level(pattern({ rules: ['AB'], looks: ['friends'] })),
    level(pattern({ rules: ['AB'], looks: ['colours'] })),
    level(pattern({ rules: ['AB'], looks: ['sizes'] })),
    level(pattern({ rules: ['AB'], looks: ['friends', 'figures'], extra: 1 })),
    level(pattern({ rules: ['AAB', 'ABB'], looks: ['figures', 'colours'] })),
    level(pattern({ rules: ['AB'], looks: ['friends', 'colours'], gap: 'missing', extra: 1 })),
    level(countingOn({ most: [4, 6], cards: [2, 3] })),
    level(pattern({ rules: ['ABC'], looks: ['friends', 'figures'] })),
    level(pattern({ rules: ['AABB', 'AAB'], looks: ['colours', 'sizes'] })),
    level(pattern({ rules: ['ABC'], looks: ['colours', 'numbers'], gap: 'missing' })),
    level(
      pattern({ rules: ['ABC', 'AABB'], looks: ['friends', 'figures'], extra: 1 }),
      countingOn({ most: [7, 9], cards: [3, 4] }),
    ),
  ],
};

/** Puzzles: parts of a whole. */
const workshop: Land = {
  name: 'workshop',
  hue: 305,
  cover: 'house',
  friends: ['monkey', 'cat'],
  finds: ['key', 'ball', 'drum', 'house', 'train'],
  levels: [
    longer(4, puzzle({ among: ANIMALS, columns: 2, rows: 1 })),
    longer(4, puzzle({ among: ANIMALS, columns: 1, rows: 2 })),
    longer(4, puzzle({ among: VEHICLES, columns: 3, rows: 1 })),
    longer(4, puzzle({ among: ANIMALS, columns: 1, rows: 3 })),
    longer(3, puzzle({ among: ANIMALS, columns: 2, rows: 2 })),
    longer(3, puzzle({ among: [...FOOD, ...VEHICLES], columns: 2, rows: 2 })),
    longer(3, puzzle({ among: ANIMALS, columns: 2, rows: 2, faint: false })),
    longer(3, puzzle({ among: ANIMALS, columns: 3, rows: 2 })),
    longer(2, puzzle({ among: [...VEHICLES, 'house', 'barn'], columns: 2, rows: 3 })),
    longer(2, puzzle({ among: ANIMALS, columns: 3, rows: 2, faint: false })),
    longer(2, puzzle({ among: ANIMALS, columns: 3, rows: 3 })),
    longer(2, puzzle({ among: ANIMALS, columns: 4, rows: 3 })),
  ],
};

/** Sounds: calls, tunes and rhymes. */
const band: Land = {
  name: 'band',
  hue: 355,
  cover: 'drum',
  friends: ['hen', 'lion'],
  finds: ['drum', 'bell', 'star', 'balloon', 'heart'],
  levels: [
    level(whoSays({ cards: [2, 2] })),
    level(whoSays({ cards: [2, 3] })),
    level(echo({ singers: 2, notes: [1, 1] })),
    level(whoSays({ cards: [3, 4] })),
    level(echo({ singers: 3, notes: [1, 2] })),
    level(rhyme({ cards: [2, 2] })),
    level(echo({ singers: 3, notes: [2, 3] })),
    level(whoSays({ cards: [4, 6] })),
    level(rhyme({ cards: [2, 3] })),
    level(echo({ singers: 4, notes: [3, 3] })),
    level(rhyme({ cards: [3, 4] })),
    level(echo({ singers: 5, notes: [3, 5] })),
  ],
};

/** Lines: the strokes that writing is made of. */
const snow: Land = {
  name: 'snow',
  hue: 215,
  cover: 'snowman',
  friends: ['penguin', 'whale'],
  finds: ['snowflake', 'snowman', 'fir', 'house', 'hat'],
  levels: [
    longer(4, trace({ paths: ['across', 'back'], reach: [18, 16] })),
    longer(4, trace({ paths: ['down', 'up'], reach: [18, 16] })),
    longer(4, trace({ paths: ['downhill', 'uphill'], reach: [17, 15] })),
    longer(4, trace({ paths: ['hill', 'valley'], reach: [16, 14] })),
    longer(4, trace({ paths: ['steps', 'zigzag'], reach: [15, 13] })),
    longer(4, trace({ paths: ['circle', 'square', 'triangle'], reach: [15, 13] })),
    longer(4, trace({ paths: ['waves', 'loop'], reach: [14, 12] })),
    longer(3, trace({ paths: ['1', '4', '7'], reach: [13, 11] })),
    longer(3, trace({ paths: ['spiral', 'heart', 'circle'], reach: [13, 11] })),
    longer(4, trace({ paths: ['2', '3', '5', '6', '8', '9'], reach: [12, 10] })),
    longer(4, trace({ paths: ['I', 'L', 'T', 'V', 'O'], reach: [12, 10] })),
    longer(4, trace({ paths: ['A', 'C', 'E', 'M', 'P'], reach: [11, 9] })),
  ],
};

/** Order: what belongs with what. */
const home: Land = {
  name: 'home',
  hue: 25,
  cover: 'basket',
  friends: ['dog', 'snail'],
  finds: ['cup', 'umbrella', 'bed', 'flower', 'key'],
  levels: [
    level(oddOneOut({ by: 'thing', cards: [3, 3] })),
    level(tidy({ homes: 2, pieces: [2, 2] })),
    level(companion({ cards: [2, 2] })),
    level(tidy({ homes: 2, pieces: [2, 4] })),
    level(oddOneOut({ by: 'thing', cards: [4, 5] })),
    level(companion({ cards: [2, 3] })),
    level(oddOneOut({ by: 'kind', cards: [3, 4] })),
    level(tidy({ homes: 3, pieces: [3, 3] })),
    level(oddOneOut({ by: 'turn', cards: [3, 4] })),
    level(companion({ cards: [3, 4] })),
    level(oddOneOut({ by: 'kind', cards: [4, 6] })),
    level(tidy({ homes: 3, pieces: [6, 6] }), oddOneOut({ by: 'turn', cards: [5, 6] })),
  ],
};

const TEACHING_LANDS: readonly Land[] = [
  meadow,
  beach,
  orchard,
  balloons,
  wood,
  night,
  river,
  workshop,
  band,
  snow,
  home,
];

/** The step between lands, so that every party visits different ones and all of them come round. */
const PARTY_STRIDE = 2;

/** Everything at once: each level has rounds from other lands, as hard as that far into them. */
const party: Land = {
  name: 'party',
  hue: 325,
  cover: 'cake',
  friends: ['pig', 'giraffe'],
  finds: ['cake', 'balloon', 'icecream', 'strawberry', 'heart'],
  levels: Array.from({ length: LEVELS_PER_LAND }, (_, index) => ({
    rounds: PARTY_ROUNDS,
    deals: Array.from(
      { length: PARTY_ROUNDS },
      (__, i) =>
        TEACHING_LANDS[(index + i * PARTY_STRIDE) % TEACHING_LANDS.length].levels[index].deals[0],
    ),
  })),
};

export const LANDS: readonly Land[] = [...TEACHING_LANDS, party];
