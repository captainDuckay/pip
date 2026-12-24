import { Print } from '../art/models';
import { printCard } from '../cards/functions';
import { Card } from '../cards/types';
import { Extent } from '../fit/models';

export const extentOf = ({ tiles: { width, height } }: Print): Extent => ({ width, height });

export const cardExtent = (card: Card): Extent => extentOf(printCard(card));

/** The same set with one more in it. */
export const withItem = <Item>(set: ReadonlySet<Item>, item: Item): ReadonlySet<Item> =>
  new Set(set).add(item);
