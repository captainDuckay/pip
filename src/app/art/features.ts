import { Drawing } from './drawing';
import { both, box, curve, oval, polygon, stroke, union } from './shapes';
import { Mood, Point, Shape } from './types';

const MIDDLE = 16;

function eye(x: number, y: number, size: number, mood: Mood): Shape {
  if (mood === 'awake') return oval(x, y, size, size * 1.35);
  const [from, to] = mood === 'asleep' ? [160, 20] : [200, 340];
  const middle = mood === 'asleep' ? y - 0.5 : y + 1.2;
  return stroke(1.3, ...curve(x, middle, size + 1.1, size + 0.7, from, to));
}

/** Two eyes the same distance from the middle. */
export const eyes = (y: number, apart: number, mood: Mood, size = 1.6): Shape =>
  both(eye(MIDDLE - apart, y, size, mood));

/** One eye, for a friend seen from the side. */
export const sideEye = (x: number, y: number, mood: Mood, size = 1.6): Shape =>
  eye(x, y, size, mood);

export const nose = (y: number, width = 2, height = 1.5): Shape => oval(MIDDLE, y, width, height);

/** The mouth under a nose: two small curves. */
export const mouth = (y: number, width = 2.4): Shape =>
  union(
    stroke(1.1, ...curve(MIDDLE - width / 2, y, width / 2, 1.4, 180, 0)),
    stroke(1.1, ...curve(MIDDLE + width / 2, y, width / 2, 1.4, 180, 0)),
  );

export const smile = (cx: number, y: number, width: number, depth: number): Shape =>
  stroke(1.2, ...curve(cx, y, width / 2, depth, 180, 0));

/** A round body with two feet, sitting under a head. */
export function sittingBody(drawing: Drawing, width = 7.5, feet = true): Drawing {
  drawing.outline(oval(MIDDLE, 26, width, 6.5));
  return feet ? drawing.outline(both(oval(MIDDLE - 4.5, 30, 3.2, 1.9))) : drawing;
}

export const ears = (...corners: readonly Point[]): Shape => both(polygon(...corners));

export const legs = (left: number, top: number, width: number, height: number): Shape =>
  both(box(left, top, width, height, 1));
