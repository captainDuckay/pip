import type { FriendName, PictureName, ThingName } from '../art/types';
import type { Card, ColourName } from '../cards/types';
import type { Ask, Pair, Random, Seat, TracePathName } from './types';

/** What a deal draws on: chance, and the words that rhyme in the child's language. */
export interface Dealer {
  readonly random: Random;
  readonly rhymes: readonly Pair[];
}

/** Tap the right one, or every right one. */
export interface ChooseRound {
  readonly kind: 'choose';
  readonly ask: Ask;
  readonly cards: readonly Card[];
  /** Which cards are right, as places in `cards`. */
  readonly right: readonly number[];
  /** A row above the cards: a pattern with a gap (null), or things to count. */
  readonly scene?: readonly (Card | null)[];
  /** Shown first, all together, and then hidden: what the scene looked like before. */
  readonly before?: readonly Card[];
}

export interface Spot {
  readonly card: Card;
  /** Pieces with the same number belong here. */
  readonly takes: number;
}

export interface Piece {
  readonly card: Card;
  readonly goes: number;
}

/** Move every piece to where it belongs. */
export interface PlaceRound {
  readonly kind: 'place';
  readonly ask: Ask;
  readonly spots: readonly Spot[];
  readonly pieces: readonly Piece[];
  readonly seat: Seat;
  /** Spots in this many columns with no space between them: a puzzle. */
  readonly columns?: number;
}

/** Give a friend as many as it asks for. */
export interface FeedRound {
  readonly kind: 'feed';
  readonly ask: Ask;
  readonly friend: FriendName;
  readonly food: PictureName;
  readonly count: number;
  readonly offered: number;
  /** The friend shows how many it wants and stops by itself. Otherwise the child says when. */
  readonly guided: boolean;
}

/** Turn over two cards at a time until all are paired. */
export interface PairsRound {
  readonly kind: 'pairs';
  readonly ask: Ask;
  readonly cards: readonly PictureName[];
}

/** A friend hides under one of the buckets, and the buckets change places. */
export interface HideRound {
  readonly kind: 'hide';
  readonly ask: Ask;
  readonly friend: FriendName;
  readonly buckets: number;
  readonly under: number;
  readonly swaps: readonly (readonly [number, number])[];
}

/** Pour one or two pots of paint to colour a picture. */
export interface MixRound {
  readonly kind: 'mix';
  readonly ask: Ask;
  readonly picture: PictureName;
  readonly goal: ColourName;
  readonly pots: readonly ColourName[];
}

/** Hear a tune sung by friends, and play it back. */
export interface EchoRound {
  readonly kind: 'echo';
  readonly ask: Ask;
  readonly singers: readonly FriendName[];
  readonly tune: readonly number[];
}

/** Lead Pip along a path with a finger. */
export interface TraceRound {
  readonly kind: 'trace';
  readonly ask: Ask;
  readonly path: TracePathName;
  /** How far a finger may stray from the path, in units of the path. */
  readonly reach: number;
}

/** Something to tidy into, and what belongs there. */
export interface Home {
  readonly home: ThingName;
  readonly things: readonly PictureName[];
}
