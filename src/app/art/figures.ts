import { both, box, oval, polygon, spikes, stroke, union, without } from './shapes';
import { Artist, Shape } from './types';

export const FIGURE_SHAPES = {
  circle: oval(16, 16, 13.5),
  square: box(3.5, 3.5, 25, 25, 1),
  triangle: polygon([16, 2], [31, 28.5], [1, 28.5]),
  star: spikes(16, 17, 5, 15.6, 7),
  heart: union(both(oval(9.4, 11, 7.6)), polygon([2.6, 14.4], [16, 7], [29.4, 14.4], [16, 30])),
  diamond: polygon([16, 1], [28, 16], [16, 31], [4, 16]),
  moon: without(oval(15.4, 16, 14.4), oval(22.6, 12.4, 11)),
  cross: union(box(11, 2.5, 10, 27, 1), box(2.5, 11, 27, 10, 1)),
  egg: (x: number, y: number) => oval(16, 18, 11, y < 18 ? 16 : 12)(x, y),
  rectangle: box(1, 8, 30, 16, 1),
} as const satisfies Record<string, Shape>;

const solid =
  (shape: Shape): Artist =>
  (d) =>
    d.ink(shape);

const sleepyMoon: Artist = (d, mood) => {
  d.ink(FIGURE_SHAPES.moon);
  if (mood !== 'awake') d.paper(stroke(1.4, [4.4, 14], [6, 15.4], [7.8, 14]));
};

export const FIGURES = {
  circle: solid(FIGURE_SHAPES.circle),
  square: solid(FIGURE_SHAPES.square),
  triangle: solid(FIGURE_SHAPES.triangle),
  star: solid(FIGURE_SHAPES.star),
  heart: solid(FIGURE_SHAPES.heart),
  diamond: solid(FIGURE_SHAPES.diamond),
  moon: sleepyMoon,
  cross: solid(FIGURE_SHAPES.cross),
  egg: solid(FIGURE_SHAPES.egg),
  rectangle: solid(FIGURE_SHAPES.rectangle),
} as const satisfies Record<keyof typeof FIGURE_SHAPES, Artist>;
