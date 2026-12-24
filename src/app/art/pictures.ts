import { PICTURE_SIDE } from './constants';
import { Drawing } from './drawing';
import { FIGURES } from './figures';
import { FRIENDS } from './friends';
import { Print } from './models';
import { THINGS } from './things';
import { Artist, FigureName, FriendName, Mood, PictureName, ThingName } from './types';

const ARTISTS: Readonly<Record<PictureName, Artist>> = { ...FRIENDS, ...THINGS, ...FIGURES };

export const FRIEND_NAMES = Object.keys(FRIENDS) as FriendName[];
export const THING_NAMES = Object.keys(THINGS) as ThingName[];
export const FIGURE_NAMES = Object.keys(FIGURES) as FigureName[];

export const isFriend = (name: PictureName): name is FriendName => name in FRIENDS;

const drawn = new Map<string, Print>();

/** A picture at a size in tiles. The same print comes back each time, so do not draw on it. */
export function picture(name: PictureName, side = PICTURE_SIDE, mood: Mood = 'awake'): Print {
  const key = `${name} ${side} ${mood}`;
  const known = drawn.get(key);
  if (known) return known;
  const drawing = new Drawing(side);
  ARTISTS[name](drawing, mood);
  const print = { tiles: drawing.bitmap, shape: drawing.shape };
  drawn.set(key, print);
  return print;
}
