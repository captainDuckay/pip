import { PICTURE_UNITS } from './constants';
import { Point, Shape } from './types';

const radians = (degrees: number): number => (degrees * Math.PI) / 180;

export function oval(cx: number, cy: number, rx: number, ry = rx, turn = 0): Shape {
  const cos = Math.cos(radians(turn));
  const sin = Math.sin(radians(turn));
  return (x, y) => {
    const dx = x - cx;
    const dy = y - cy;
    return ((dx * cos + dy * sin) / rx) ** 2 + ((dy * cos - dx * sin) / ry) ** 2 <= 1;
  };
}

export function box(left: number, top: number, width: number, height: number, round = 0): Shape {
  const cx = left + width / 2;
  const cy = top + height / 2;
  return (x, y) => {
    const dx = Math.abs(x - cx) - (width / 2 - round);
    const dy = Math.abs(y - cy) - (height / 2 - round);
    if (dx > round || dy > round) return false;
    return dx <= 0 || dy <= 0 || dx * dx + dy * dy <= round * round;
  };
}

export function polygon(...corners: readonly Point[]): Shape {
  return (x, y) => {
    let inside = false;
    corners.forEach(([x1, y1], i) => {
      const [x2, y2] = corners[(i + 1) % corners.length];
      if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside;
    });
    return inside;
  };
}

function distanceToSegment(x: number, y: number, [x1, y1]: Point, [x2, y2]: Point): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = dx * dx + dy * dy;
  const share = length ? Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / length)) : 0;
  return Math.hypot(x - x1 - share * dx, y - y1 - share * dy);
}

/** A line with round ends through the points. */
export const stroke =
  (width: number, ...points: readonly Point[]): Shape =>
  (x, y) =>
    points.some((point, i) => i > 0 && distanceToSegment(x, y, points[i - 1], point) <= width / 2);

/** Points on part of an oval, from one angle to another, for {@link stroke}. Zero degrees is to the right. */
export function curve(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  from: number,
  to: number,
): Point[] {
  const steps = 16;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = radians(from + ((to - from) * i) / steps);
    return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)] as const;
  });
}

/** Points around a centre at two distances in turn: a star, a spiky coat. */
export function spikes(cx: number, cy: number, count: number, outer: number, inner: number): Shape {
  const corners = Array.from({ length: count * 2 }, (_, i): Point => {
    const angle = radians(-90 + (i * 180) / count);
    const reach = i % 2 ? inner : outer;
    return [cx + reach * Math.cos(angle), cy + reach * Math.sin(angle)];
  });
  return polygon(...corners);
}

/** Discs in a ring: wool, a mane, petals, a cloud. */
export function ringOfDiscs(
  cx: number,
  cy: number,
  count: number,
  reachX: number,
  reachY: number,
  radius: number,
  turn = 0,
): Shape {
  return union(
    ...Array.from({ length: count }, (_, i) => {
      const angle = radians(turn + (i * 360) / count);
      return oval(cx + reachX * Math.cos(angle), cy + reachY * Math.sin(angle), radius);
    }),
  );
}

export const union =
  (...shapes: readonly Shape[]): Shape =>
  (x, y) =>
    shapes.some((shape) => shape(x, y));

export const within =
  (...shapes: readonly Shape[]): Shape =>
  (x, y) =>
    shapes.every((shape) => shape(x, y));

export const without =
  (shape: Shape, ...holes: readonly Shape[]): Shape =>
  (x, y) =>
    shape(x, y) && !holes.some((hole) => hole(x, y));

export const mirrored =
  (shape: Shape): Shape =>
  (x, y) =>
    shape(PICTURE_UNITS - x, y);

/** The shape on the left and its mirror image on the right. */
export const both = (shape: Shape): Shape => union(shape, mirrored(shape));
