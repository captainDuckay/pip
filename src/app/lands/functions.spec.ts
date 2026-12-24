import { seededRandom } from '../random/functions';
import { printCard } from '../cards/functions';
import { Card } from '../cards/types';
import { COMPANIONS, MIXES, STRANGERS, TRAITS } from '../rounds/constants';
import { Round } from '../rounds/types';
import { WORDS, questionOf } from '../talk/functions';
import { LANDS } from './lands';
import { LAND_NAMES, LEVELS_PER_LAND } from './constants';
import { dealRound, landNamed, nextRung, rewardOf } from './functions';

const SEEDS = 12;
const languages = Object.values(WORDS);

const everyLevel = LANDS.flatMap((land) =>
  land.levels.map((level, index) => ({ land, level, title: `${land.name} ${index + 1}` })),
);

/** Rounds from the gentlest to the hardest of a level, for several children. */
function roundsOf(level: (typeof everyLevel)[number]['level']): Round[] {
  return Array.from({ length: SEEDS }, (_, seed) => {
    const words = languages[seed % languages.length];
    const dealer = { random: seededRandom(seed + 1), rhymes: words.rhymes };
    return Array.from({ length: level.rounds }, (__, i) => dealRound(level, i, i, dealer));
  }).flat();
}

const cardsOf = (round: Round): readonly Card[] => {
  switch (round.kind) {
    case 'choose':
      return [...round.cards, ...(round.scene ?? []).flatMap((card) => card ?? [])];
    case 'place':
      return [...round.spots, ...round.pieces].map(({ card }) => card);
    default:
      return [];
  }
};

function expectSolvable(round: Round): void {
  switch (round.kind) {
    case 'choose': {
      expect(round.right.length).toBeGreaterThan(0);
      expect(round.right.length).toBeLessThan(round.cards.length);
      const right = new Set(round.right.map((i) => JSON.stringify(round.cards[i])));
      const wrong = round.cards.filter((_, i) => !round.right.includes(i));
      for (const card of wrong) expect(right).not.toContain(JSON.stringify(card));
      return;
    }
    case 'place': {
      const open = round.spots.map(({ takes }) => takes);
      for (const { goes } of round.pieces) {
        expect(open).toContain(goes);
        if (round.seat !== 'swallowed') open.splice(open.indexOf(goes), 1);
      }
      return;
    }
    case 'feed':
      expect(round.count).toBeGreaterThan(0);
      expect(round.offered).toBeGreaterThan(round.count);
      return;
    case 'pairs':
      for (const name of round.cards) {
        expect(round.cards.filter((other) => other === name)).toHaveLength(2);
      }
      return;
    case 'hide':
      expect(round.under).toBeLessThan(round.buckets);
      for (const [one, other] of round.swaps) expect(one).not.toBe(other);
      return;
    case 'mix': {
      const recipe = MIXES.find(([, , made]) => made === round.goal);
      expect(round.pots).toEqual(expect.arrayContaining(recipe?.slice(0, 2) ?? []));
      expect(new Set(round.pots).size).toBe(round.pots.length);
      return;
    }
    case 'echo':
      expect(round.tune.length).toBeGreaterThan(0);
      for (const note of round.tune) expect(round.singers[note]).toBeDefined();
      return;
    case 'trace':
      expect(round.reach).toBeGreaterThan(0);
  }
}

describe('lands', () => {
  it('has twelve lands of twelve levels', () => {
    expect(LANDS.map(({ name }) => name)).toEqual([...LAND_NAMES]);
    for (const { levels } of LANDS) expect(levels).toHaveLength(LEVELS_PER_LAND);
  });

  it.each(everyLevel)('$title can always be finished', ({ level }) => {
    for (const round of roundsOf(level)) expectSolvable(round);
  });

  it.each(everyLevel)('$title can be drawn and put into words', ({ level }) => {
    for (const round of roundsOf(level)) {
      for (const card of cardsOf(round)) {
        expect(printCard(card).tiles.litCount()).toBeGreaterThan(0);
      }
      for (const words of languages) {
        const said = [
          questionOf(round.ask, words),
          ...cardsOf(round).map((card) => words.name(card)),
        ].join(' ');
        expect(said).not.toMatch(/undefined|null|NaN|\s\s/);
      }
    }
  });

  it('never asks a child who is listening the same thing twice in a row, where there is a choice', () => {
    const { levels } = landNamed('meadow');
    const dealer = { random: seededRandom(3), rhymes: [] };
    const asked: string[] = [];
    for (let i = 0; i < 5; i++) asked.push(JSON.stringify(dealRound(levels[1], i, i, dealer).ask));
    expect(new Set(asked).size).toBeGreaterThan(3);
  });

  it('gives every friend one land to live in', () => {
    const friends = LANDS.flatMap((land) => land.friends);
    expect(new Set(friends).size).toBe(friends.length);
  });

  it('lets a friend move in halfway and at the end', () => {
    const meadow = landNamed('meadow');
    expect(rewardOf(meadow, 5)).toBe(meadow.friends[0]);
    expect(rewardOf(meadow, 11)).toBe(meadow.friends[1]);
    expect(meadow.finds).toContain(rewardOf(meadow, 0));
  });

  it('visits every other land in the course of the parties', () => {
    const visited = new Set(
      landNamed('party').levels.flatMap(({ deals }) =>
        deals.map((deal) =>
          LANDS.find(
            (land) => land.name !== 'party' && land.levels.some((l) => l.deals[0] === deal),
          ),
        ),
      ),
    );
    expect(visited.size).toBe(LANDS.length - 1);
  });
});

describe('questions with one answer', () => {
  it('never offers something that has the trait among what does not', () => {
    for (const { yes, no } of Object.values(TRAITS)) {
      for (const name of no) expect(yes as readonly string[]).not.toContain(name);
    }
  });

  it('never offers a companion among the strangers', () => {
    for (const name of COMPANIONS.flat()) expect(STRANGERS).not.toContain(name);
  });
});

describe('nextRung', () => {
  it('climbs after a clean round, rests after a miss and eases off after more', () => {
    expect(nextRung(2, 0, 5)).toBe(3);
    expect(nextRung(2, 1, 5)).toBe(2);
    expect(nextRung(2, 2, 5)).toBe(1);
  });

  it('stays within the level', () => {
    expect(nextRung(4, 0, 5)).toBe(4);
    expect(nextRung(0, 3, 5)).toBe(0);
  });
});
