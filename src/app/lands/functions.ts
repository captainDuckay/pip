import { PictureName } from '../art/types';
import { Dealer } from '../rounds/models';
import { Round } from '../rounds/types';
import { LEVELS_PER_LAND } from './constants';
import { LANDS } from './lands';
import { Land, Level } from './models';
import { LandName } from './types';

export function landNamed(name: LandName): Land {
  const land = LANDS.find((candidate) => candidate.name === name);
  if (!land) throw new Error(`There is no land called ${name}`);
  return land;
}

const HALFWAY = LEVELS_PER_LAND / 2 - 1;

/** What moves in when a level is done: a friend halfway and at the end, something that grows otherwise. */
export function rewardOf(land: Land, level: number): PictureName {
  if (level === HALFWAY) return land.friends[0];
  if (level === LEVELS_PER_LAND - 1) return land.friends[1];
  return land.finds[level % land.finds.length];
}

/** How far up a level the child is after a round: on when it went well, back when it was too much. */
export function nextRung(rung: number, misses: number, rounds: number): number {
  const TOO_MANY_MISSES = 2;
  if (misses >= TOO_MANY_MISSES) return Math.max(0, rung - 1);
  return misses ? rung : Math.min(rounds - 1, rung + 1);
}

const TRIES = 12;

/** Deals a round, and deals again rather than ask what was already asked in this level. */
export function dealRound(
  level: Level,
  index: number,
  rung: number,
  dealer: Dealer,
  asked: readonly string[] = [],
): Round {
  const deal = level.deals[index % level.deals.length];
  const climb = level.rounds > 1 ? rung / (level.rounds - 1) : 1;
  let round = deal(dealer, climb);
  for (let i = 1; i < TRIES && asked.includes(fingerprint(round)); i++) round = deal(dealer, climb);
  return round;
}

/** What makes two rounds feel the same to a child: the question, or the material where that never changes. */
export function fingerprint(round: Round): string {
  switch (round.kind) {
    case 'choose':
      return JSON.stringify([round.ask, round.right.map((i) => round.cards[i])]);
    case 'place':
      return JSON.stringify([round.ask, round.spots.map(({ card }) => card)]);
    case 'pairs':
      return JSON.stringify(round.cards);
    case 'echo':
      return JSON.stringify(round.tune);
    case 'hide':
      return JSON.stringify([round.friend, round.under]);
    case 'trace':
      return round.path;
    case 'feed':
    case 'mix':
      return JSON.stringify(round.ask);
  }
}
