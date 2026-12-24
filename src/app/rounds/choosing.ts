import { isFriend } from '../art/pictures';
import { FriendName, PictureName } from '../art/types';
import { pictureCard } from '../cards/functions';
import { Card, CardSize, ColourName } from '../cards/types';
import {
  ALL_FIGURES,
  ANIMALS,
  CALLERS,
  COMPANIONS,
  FIRST_COLOURS,
  FOOD,
  HOME,
  PAINTABLE,
  STRANGERS,
  TRAITS,
  VEHICLES,
} from './constants';
import { between, climbTo, numbersAround, pick, shuffled, take, upTo } from './functions';
import { ChooseRound } from './models';
import { Ask, Climb, Contrast, Deal, Random, TraitName } from './types';

/** Mixes the right cards among the others. */
function choose(
  ask: Ask,
  right: readonly Card[],
  others: readonly Card[],
  random: Random,
  more: Pick<ChooseRound, 'scene' | 'before'> = {},
): ChooseRound {
  const cards = shuffled([...right, ...others], random);
  return {
    kind: 'choose',
    ask,
    cards,
    right: cards.flatMap((card, i) => (right.includes(card) ? i : [])),
    ...more,
  };
}

interface Finding {
  readonly among: readonly PictureName[];
  readonly cards: Climb;
}

/** Where is the cat? */
export const find =
  ({ among, cards }: Finding): Deal =>
  ({ random }, climb) => {
    const [right, ...others] = take(among, climbTo(cards, climb), random).map((name) =>
      pictureCard(name),
    );
    return choose({ ask: 'find', card: right }, [right], others, random);
  };

/** Find the cat and the dog. */
export const findBoth =
  ({ among, cards }: Finding): Deal =>
  ({ random }, climb) => {
    const [one, other, ...others] = take(among, climbTo(cards, climb), random).map((name) =>
      pictureCard(name),
    );
    return choose({ ask: 'findBoth', cards: [one, other] }, [one, other], others, random);
  };

/** What can fly? */
export const withTrait =
  ({ traits, cards }: { readonly traits: readonly TraitName[]; readonly cards: Climb }): Deal =>
  ({ random }, climb) => {
    const trait = pick(traits, random);
    const right = pictureCard(pick<PictureName>(TRAITS[trait].yes, random));
    const others = take<PictureName>(TRAITS[trait].no, climbTo(cards, climb) - 1, random);
    return choose(
      { ask: 'trait', trait },
      [right],
      others.map((name) => pictureCard(name)),
      random,
    );
  };

/** Who says moo? */
export const whoSays =
  ({ cards }: { readonly cards: Climb }): Deal =>
  ({ random }, climb) => {
    const [friend, ...others] = take<FriendName>(CALLERS, climbTo(cards, climb), random);
    return choose(
      { ask: 'says', friend },
      [pictureCard(friend)],
      others.map((name) => pictureCard(name)),
      random,
    );
  };

/** What rhymes with cat? */
export const rhyme =
  ({ cards }: { readonly cards: Climb }): Deal =>
  ({ random, rhymes }, climb) => {
    const [given, right] = shuffled(pick(rhymes, random), random);
    const sounds = new Set(
      rhymes.flatMap((pair) => (pair.includes(given) || pair.includes(right) ? pair : [])),
    );
    const others = take(
      [...ANIMALS, ...FOOD, ...VEHICLES, ...HOME].filter((name) => !sounds.has(name)),
      climbTo(cards, climb) - 1,
      random,
    );
    return choose(
      { ask: 'rhymes', picture: given },
      [pictureCard(right)],
      others.map((name) => pictureCard(name)),
      random,
      { scene: [pictureCard(given)] },
    );
  };

/** What goes with the rabbit? */
export const companion =
  ({ cards }: { readonly cards: Climb }): Deal =>
  ({ random }, climb) => {
    const [given, right] = pick(COMPANIONS, random);
    const others = take(STRANGERS, climbTo(cards, climb) - 1, random);
    return choose(
      { ask: 'goesWith', picture: given },
      [pictureCard(right)],
      others.map((name) => pictureCard(name)),
      random,
      { scene: [pictureCard(given)] },
    );
  };

interface Colouring {
  readonly colours: readonly ColourName[];
  readonly cards: Climb;
  readonly among?: readonly PictureName[];
}

/** Where is the red balloon? One kind of thing in different colours. */
export const findColour =
  ({ colours, cards, among = ['balloon'] }: Colouring): Deal =>
  ({ random }, climb) => {
    const name = pick(among, random);
    const [right, ...others] = take(colours, climbTo(cards, climb), random).map((colour) =>
      pictureCard(name, { colour }),
    );
    return choose({ ask: 'find', card: right }, [right], others, random);
  };

/** Where is the red car? Some of the others are red, some are cars, and none is both. */
export const findColouredThing =
  ({ colours, cards, among = PAINTABLE }: Colouring): Deal =>
  ({ random }, climb) => {
    const count = climbTo(cards, climb);
    const [colour, ...otherColours] = take(colours, colours.length, random);
    const [name, ...otherNames] = take(among, among.length, random);
    const right = pictureCard(name, { colour });
    const others = Array.from({ length: count - 1 }, (_, i) =>
      i % 2
        ? pictureCard(otherNames[i], { colour })
        : pictureCard(name, { colour: otherColours[i % otherColours.length] }),
    ).filter(
      (card, i, all) =>
        all.findIndex((other) => other.picture === card.picture && other.colour === card.colour) ===
        i,
    );
    return choose({ ask: 'find', card: right }, [right], others, random);
  };

/** Find all the red balloons. */
export const findAllOfColour =
  ({ colours, cards, among = ['balloon'] }: Colouring): Deal =>
  ({ random }, climb) => {
    const count = climbTo(cards, climb);
    const name = pick(among, random);
    const [colour, ...otherColours] = take(colours, colours.length, random);
    const wanted = between(2, Math.max(2, Math.floor(count / 2)), random);
    const right = Array.from({ length: wanted }, () => pictureCard(name, { colour }));
    const others = Array.from({ length: count - wanted }, () =>
      pictureCard(name, { colour: pick(otherColours, random) }),
    );
    return choose({ ask: 'findAll', picture: name, colour }, right, others, random);
  };

const SIZE_OF_CONTRAST = { biggest: 3, middle: 2, smallest: 1 } as const satisfies Record<
  string,
  CardSize
>;

/** Find the biggest one. The same picture in two or three sizes. */
export const bySize =
  ({
    contrasts,
    among = ANIMALS,
  }: {
    readonly contrasts: readonly (keyof typeof SIZE_OF_CONTRAST)[];
    readonly among?: readonly PictureName[];
  }): Deal =>
  ({ random }) => {
    const contrast = pick(contrasts, random);
    const name = pick(among, random);
    const sizes: readonly CardSize[] = contrasts.includes('middle') ? [1, 2, 3] : [1, 3];
    const cards = sizes.map((size) => pictureCard(name, { size }));
    const right = cards.filter(({ size }) => size === SIZE_OF_CONTRAST[contrast]);
    return choose(
      { ask: 'contrast', contrast },
      right,
      cards.filter((card) => !right.includes(card)),
      random,
    );
  };

const LONGEST_TRAIN = 4;
const TALLEST_TOWER = 7;

/** Find the longest train, or the tallest tower. */
export const byLength =
  ({
    contrasts,
    cards,
  }: {
    readonly contrasts: readonly Contrast[];
    readonly cards: Climb;
  }): Deal =>
  ({ random }, climb) => {
    const contrast = pick(contrasts, random);
    const isTrain = contrast === 'longest' || contrast === 'shortest';
    const lengths = take(
      isTrain ? upTo(LONGEST_TRAIN) : upTo(TALLEST_TOWER),
      climbTo(cards, climb),
      random,
    );
    const best =
      contrast === 'longest' || contrast === 'tallest'
        ? Math.max(...lengths)
        : Math.min(...lengths);
    const cardOf = (length: number): Card =>
      isTrain ? { kind: 'train', wagons: length } : { kind: 'tower', blocks: length };
    return choose(
      { ask: 'contrast', contrast },
      [cardOf(best)],
      lengths.filter((length) => length !== best).map(cardOf),
      random,
    );
  };

const COUNTED: readonly PictureName[] = ['duck', 'apple', 'fish', 'star', 'ball', 'bee', 'flower'];

interface Counting {
  readonly most: Climb;
  readonly cards: Climb;
}

/** How many ducks are there? Answered with dots, or with a figure. */
export const howMany =
  ({ most, cards, answer }: Counting & { readonly answer: 'dots' | 'digit' }): Deal =>
  ({ random }, climb) => {
    const highest = climbTo(most, climb);
    const count = between(1, highest, random);
    const name = pick(COUNTED, random);
    const numbers = numbersAround(count, climbTo(cards, climb), highest, random);
    const cardOf = (number: number): Card => ({ kind: answer, count: number });
    return choose(
      { ask: 'howMany', picture: name },
      [cardOf(count)],
      numbers.filter((number) => number !== count).map(cardOf),
      random,
      { scene: Array.from({ length: count }, () => pictureCard(name, { size: 1 })) },
    );
  };

/** Where is the number three? */
export const findNumber =
  ({ most, cards }: Counting): Deal =>
  ({ random }, climb) => {
    const highest = climbTo(most, climb);
    const [count, ...others] = take(upTo(highest), climbTo(cards, climb), random);
    const cardOf = (number: number): Card => ({ kind: 'digit', count: number });
    return choose({ ask: 'number', count }, [cardOf(count)], others.map(cardOf), random);
  };

const GROUP_LIMIT = 9;

/** Where are there most apples? The difference shrinks as the level climbs. */
export const compare =
  ({
    asks,
    cards,
    apart,
  }: {
    readonly asks: readonly ('most' | 'fewest')[];
    readonly cards: Climb;
    /** How many more the answer has than the next. */
    readonly apart: Climb;
  }): Deal =>
  ({ random }, climb) => {
    const ask = pick(asks, random);
    const name = pick(COUNTED, random);
    const gap = climbTo(apart, climb);
    const others = climbTo(cards, climb) - 1;
    const spread = gap + others - 1;
    const least = between(1, GROUP_LIMIT - spread, random);
    const counts =
      ask === 'most'
        ? [least + spread, ...Array.from({ length: others }, (_, i) => least + i)]
        : [least, ...Array.from({ length: others }, (_, i) => least + gap + i)];
    const [right, ...rest] = counts.map((count): Card => ({ kind: 'group', picture: name, count }));
    return choose({ ask, picture: name }, [right], rest, random);
  };

/** Which one does not belong? */
export const oddOneOut =
  ({ by, cards }: { readonly by: 'thing' | 'kind' | 'turn'; readonly cards: Climb }): Deal =>
  ({ random }, climb) => {
    const count = climbTo(cards, climb) - 1;
    if (by === 'turn') {
      const name = pick<PictureName>(['cat', 'cup', 'house', 'tree', 'bus', 'penguin'], random);
      const same = Array.from({ length: count }, () => pictureCard(name));
      return choose({ ask: 'odd' }, [pictureCard(name, { upsideDown: true })], same, random);
    }
    const [group, other] = take<readonly PictureName[]>([ANIMALS, FOOD, VEHICLES], 2, random);
    const odd = pictureCard(pick(other, random));
    const [first, ...more] = take(group, count, random);
    const same = by === 'thing' ? Array.from({ length: count }, () => first) : [first, ...more];
    return choose(
      { ask: 'odd' },
      [odd],
      same.map((name) => pictureCard(name)),
      random,
    );
  };

const FEW_THINGS = 3;

/** Look at these. Now one is gone: which one? */
export const whatIsGone =
  ({ among, cards }: Finding): Deal =>
  ({ random }, climb) => {
    const count = climbTo(cards, climb);
    const strangers = count > FEW_THINGS ? 2 : 1;
    const [gone, ...rest] = take(among, count + strangers, random);
    const shown = shuffled([gone, ...rest.slice(strangers)], random);
    return choose(
      { ask: 'gone', friends: isFriend(gone) },
      [pictureCard(gone)],
      rest.slice(0, strangers).map((name) => pictureCard(name)),
      random,
      {
        before: shown.map((name) => pictureCard(name)),
        scene: shown.map((name) => (name === gone ? null : pictureCard(name))),
      },
    );
  };

type PatternLook = 'figures' | 'friends' | 'colours' | 'sizes' | 'numbers';

type PatternRule = 'AB' | 'AAB' | 'ABB' | 'ABC' | 'AABB';

function patternCards(look: PatternLook, count: number, random: Random): Card[] {
  switch (look) {
    case 'figures':
      return take(ALL_FIGURES, count, random).map((name) => pictureCard(name));
    case 'friends':
      return take(ANIMALS, count, random).map((name) => pictureCard(name));
    case 'colours':
      return take(FIRST_COLOURS, count, random).map((colour) => pictureCard('balloon', { colour }));
    case 'sizes': {
      const name = pick(ANIMALS, random);
      return shuffled<CardSize>([1, 3], random).map((size) => pictureCard(name, { size }));
    }
    case 'numbers':
      return take(upTo(6), count, random).map((number): Card => ({ kind: 'dots', count: number }));
  }
}

/** A card as it stands in a row: a picture without a size of its own is drawn smaller. */
const inRow = (card: Card): Card =>
  card.kind === 'picture' ? { ...card, size: card.size ?? 2 } : card;

const LONGEST_PATTERN = 7;

/** Cat, dog, cat, dog: what comes next? Or, with a gap further back, what is missing? */
export const pattern =
  ({
    rules,
    looks,
    gap = 'next',
    extra = 0,
  }: {
    readonly rules: readonly PatternRule[];
    readonly looks: readonly PatternLook[];
    readonly gap?: 'next' | 'missing';
    /** Cards to choose from that are not in the pattern at all. */
    readonly extra?: number;
  }): Deal =>
  ({ random }) => {
    const rule = pick(rules, random);
    const letters = [...new Set(rule)];
    const all = patternCards(pick(looks, random), letters.length + extra, random);
    const length = Math.min(LONGEST_PATTERN, between(2 * rule.length, 3 * rule.length - 1, random));
    const at = gap === 'next' ? length - 1 : between(rule.length, length - 2, random);
    const row = Array.from({ length }, (_, i) => all[letters.indexOf(rule[i % rule.length])]);
    return choose(
      { ask: gap },
      [row[at]],
      all.filter((card) => card !== row[at]),
      random,
      {
        scene: row.map((card, i) => (i === at ? null : inRow(card))),
      },
    );
  };

/** One, two, three: what comes next? */
export const countingOn =
  ({ most, cards }: Counting): Deal =>
  ({ random }, climb) => {
    const highest = climbTo(most, climb);
    const next = between(4, highest, random);
    const others = numbersAround(next, climbTo(cards, climb), highest, random);
    const cardOf = (count: number): Card => ({ kind: 'dots', count });
    return choose(
      { ask: 'next' },
      [cardOf(next)],
      others.filter((count) => count !== next).map(cardOf),
      random,
      { scene: [...[next - 3, next - 2, next - 1].map(cardOf), null] },
    );
  };
