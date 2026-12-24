import { Climb, Random } from './types';

/** A whole number on the way from the gentlest to the hardest. */
export const climbTo = ([from, to]: Climb, climb: number): number =>
  Math.round(from + (to - from) * climb);

export const pick = <T>(items: readonly T[], random: Random): T =>
  items[Math.floor(random() * items.length)];

export function shuffled<T>(items: readonly T[], random: Random): T[] {
  const mixed = [...items];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

/** Some of the items, all different, in no order. Fewer when there are not enough. */
export const take = <T>(items: readonly T[], count: number, random: Random): T[] =>
  shuffled(items, random).slice(0, count);

/** A whole number from `least` up to and including `most`. */
export const between = (least: number, most: number, random: Random): number =>
  least + Math.floor(random() * (most - least + 1));

export const upTo = (count: number): number[] => Array.from({ length: count }, (_, i) => i + 1);

/** Numbers near a number, itself among them, to choose from. */
export function numbersAround(
  count: number,
  choices: number,
  most: number,
  random: Random,
): number[] {
  const nearest = shuffled(upTo(Math.max(most, choices)), random)
    .filter((other) => other !== count)
    .sort((a, b) => Math.abs(a - count) - Math.abs(b - count));
  return shuffled([count, ...nearest.slice(0, choices - 1)], random);
}
