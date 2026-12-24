import type { FriendName, PictureName } from '../art/types';
import type { Deal } from '../rounds/types';
import type { LandName } from './types';

export interface Level {
  readonly rounds: number;
  /** Dealt from in turn, one for each round. */
  readonly deals: readonly Deal[];
}

/** A place that teaches one thing, on a plane of its own hue. */
export interface Land {
  readonly name: LandName;
  readonly hue: number;
  /** A darker plane, for the night. */
  readonly dusk?: boolean;
  readonly cover: PictureName;
  /** Who moves in halfway through, and who moves in at the end. */
  readonly friends: readonly [FriendName, FriendName];
  /** What grows here when a level is done. */
  readonly finds: readonly PictureName[];
  readonly levels: readonly Level[];
}
