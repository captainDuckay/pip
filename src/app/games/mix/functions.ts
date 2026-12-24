import { ColourName } from '../../cards/types';
import { MIXES } from '../../rounds/constants';

/** The colour two paints make, or null when it is one without a name here. */
export function mixed(one: ColourName, other: ColourName): ColourName | null {
  const recipe = MIXES.find(([a, b]) => (a === one && b === other) || (a === other && b === one));
  return recipe?.[2] ?? null;
}
