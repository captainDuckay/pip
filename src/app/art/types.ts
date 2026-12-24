import type { FRIENDS } from './friends';
import type { FIGURES } from './figures';
import type { THINGS } from './things';
import type { Drawing } from './drawing';

/** An area of a picture, in units: whether a point lies inside it. */
export type Shape = (x: number, y: number) => boolean;

export type Point = readonly [x: number, y: number];

export type Mood = 'awake' | 'asleep' | 'happy';

export type Artist = (drawing: Drawing, mood: Mood) => void;

export type FriendName = keyof typeof FRIENDS;
export type ThingName = keyof typeof THINGS;
export type FigureName = keyof typeof FIGURES;
export type PictureName = FriendName | ThingName | FigureName;
