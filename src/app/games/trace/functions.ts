import { Bitmap } from '@captainduckay/relief';
import { Print } from '../../art/models';
import { Point } from '../../art/types';
import { Strokes } from '../../rounds/types';
import { Box } from '../../fit/models';
import { Step, Track } from './models';

const between = ([x1, y1]: Point, [x2, y2]: Point): number => Math.hypot(x2 - x1, y2 - y1);

/** Walks along a stroke and leaves a point at every unit, and one at the end. */
export function trackOf(stroke: readonly Point[]): Track {
  const track: Point[] = [stroke[0]];
  let left = 1;
  for (let i = 1; i < stroke.length; i++) {
    const [from, to] = [stroke[i - 1], stroke[i]];
    const length = between(from, to);
    let at = left;
    for (; at <= length; at++) {
      const share = at / length;
      track.push([from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share]);
    }
    left = at - length;
  }
  const end = stroke[stroke.length - 1];
  if (between(track[track.length - 1], end) > 0) track.push(end);
  return track;
}

export const tracksOf = (strokes: Strokes): readonly Track[] => strokes.map(trackOf);

/** A finger may pull Pip this much further than it reaches, but not across to a later bend. */
const LOOK_AHEAD = 14;

/** How far along Pip comes when a finger is at a point: as far as the finger reaches, never back. */
export function advance(track: Track, along: number, finger: Point, reach: number): number {
  let next = along;
  let nearest = between(track[along], finger);
  const limit = Math.min(track.length - 1, along + LOOK_AHEAD);
  for (let i = along + 1; i <= limit; i++) {
    const distance = between(track[i], finger);
    if (distance <= reach && distance <= nearest) [next, nearest] = [i, distance];
  }
  return next;
}

/** The start of the next stroke once this one has been followed to its end. */
export function settled(tracks: readonly Track[], { stroke, along }: Step): Step {
  const isAtEnd = along >= tracks[stroke].length - 1;
  return isAtEnd && stroke < tracks.length - 1
    ? { stroke: stroke + 1, along: 0 }
    : { stroke, along };
}

export const isAtGoal = (tracks: readonly Track[], { stroke, along }: Step): boolean =>
  stroke === tracks.length - 1 && along >= tracks[stroke].length - 1;

/** The share of the whole path that lies behind Pip. */
export function shareDone(tracks: readonly Track[], { stroke, along }: Step): number {
  const lengths = tracks.map((track) => track.length - 1);
  const before = lengths.slice(0, stroke).reduce((sum, length) => sum + length, 0);
  const whole = lengths.reduce((sum, length) => sum + length, 0);
  return (before + along) / whole;
}

const ROAD_RADIUS = 7;
const LINE_RADIUS = 2.5;
const DOT_SIDE = 3;
const DOT_STEP = 6;

/** Around a path there is room for the road, and above it for Pip, who stands on it. */
const MARGIN = 14;
const MARGIN_ABOVE = 22;

/** The board that a path needs. Its corner is in units of the path. */
export function boardOf(tracks: readonly Track[]): Box {
  const xs = tracks.flat().map(([x]) => x);
  const ys = tracks.flat().map(([, y]) => y);
  const x = Math.floor(Math.min(...xs)) - MARGIN;
  const y = Math.floor(Math.min(...ys)) - MARGIN_ABOVE;
  return {
    x,
    y,
    width: Math.ceil(Math.max(...xs)) + MARGIN - x,
    height: Math.ceil(Math.max(...ys)) + MARGIN - y,
  };
}

/** The road as paper, with dots to follow and a thick line where Pip has been. */
export function printPath(tracks: readonly Track[], board: Box, { stroke, along }: Step): Print {
  const tiles = new Bitmap(board.width, board.height);
  const shape = new Bitmap(board.width, board.height);
  tracks.forEach((track, i) => {
    const done = i < stroke ? track.length - 1 : i === stroke ? along : -1;
    track.forEach(([x, y], at) => {
      shape.disc(x - board.x, y - board.y, ROAD_RADIUS);
      if (at <= done) tiles.disc(x - board.x, y - board.y, LINE_RADIUS);
      else if (at % DOT_STEP === 0) {
        const [left, top] = [x - board.x, y - board.y].map((to) => Math.round(to - DOT_SIDE / 2));
        tiles.fillRect(left, top, DOT_SIDE, DOT_SIDE);
      }
    });
  });
  return { tiles, shape };
}
