import { MIN_TILE_DEVICE_PX } from '@captainduckay/relief';
import { Arrangement, Extent, Fitted } from './models';

/** Picks the layout that can have the largest tiles in a box measured in CSS pixels. */
export function bestFit(
  layouts: readonly Extent[],
  box: Extent,
  devicePixelRatio: number,
  largestPitch: number,
): Fitted {
  const roomFor = ({ width, height }: Extent): number =>
    Math.floor(Math.min(box.width / width, box.height / height) * devicePixelRatio);
  const rooms = layouts.map(roomFor);
  const room = Math.max(...rooms);
  const tile = Math.max(
    MIN_TILE_DEVICE_PX,
    Math.min(room, Math.floor(largestPitch * devicePixelRatio)),
  );
  return { index: rooms.indexOf(room), pitch: tile / devicePixelRatio };
}

const widest = (items: readonly Extent[]): number => Math.max(0, ...items.map((i) => i.width));
const tallest = (items: readonly Extent[]): number => Math.max(0, ...items.map((i) => i.height));

/** Rows of so many columns, each thing standing on the ground of its row, the last row centred. */
export function grid(items: readonly Extent[], columns: number, gap: number): Arrangement {
  const cell = widest(items);
  const across = Math.min(columns, items.length);
  const width = Math.max(0, across * (cell + gap) - gap);
  const places: { x: number; y: number }[] = [];
  let top = 0;
  for (let start = 0; start < items.length; start += columns) {
    const row = items.slice(start, start + columns);
    const height = tallest(row);
    const left = Math.floor((width - row.length * (cell + gap) + gap) / 2);
    row.forEach((item, i) => {
      const x = left + i * (cell + gap) + Math.floor((cell - item.width) / 2);
      places.push({ x, y: top + height - item.height });
    });
    top += height + gap;
  }
  return { width, height: Math.max(0, top - gap), places };
}

/** Every grid without a row that is mostly empty, from a single row to a single column. */
export function grids(items: readonly Extent[], gap: number, mostRows = Infinity): Arrangement[] {
  return Array.from({ length: items.length }, (_, i) => items.length - i)
    .filter((columns) => {
      const rows = Math.ceil(items.length / columns);
      const spare = rows * columns - items.length;
      return rows <= mostRows && spare <= Math.max(1, columns / 2);
    })
    .map((columns) => grid(items, columns, gap));
}

const shifted = ({ places }: Arrangement, dx: number, dy: number): Arrangement['places'] =>
  places.map(({ x, y }) => ({ x: x + dx, y: y + dy }));

const middle = (space: number, size: number): number => Math.floor((space - size) / 2);

/** One arrangement above another. The places of the first come first. */
export function stacked(above: Arrangement, below: Arrangement, gap: number): Arrangement {
  const width = Math.max(above.width, below.width);
  return {
    width,
    height: above.height + gap + below.height,
    places: [
      ...shifted(above, middle(width, above.width), 0),
      ...shifted(below, middle(width, below.width), above.height + gap),
    ],
  };
}

/** One arrangement to the left of another. The places of the first come first. */
export function beside(left: Arrangement, right: Arrangement, gap: number): Arrangement {
  const height = Math.max(left.height, right.height);
  return {
    width: left.width + gap + right.width,
    height,
    places: [
      ...shifted(left, 0, middle(height, left.height)),
      ...shifted(right, left.width + gap, middle(height, right.height)),
    ],
  };
}

/** Every way to set two groups out, over or beside each other. */
export const together = (
  first: readonly Arrangement[],
  second: readonly Arrangement[],
  gap: number,
): Arrangement[] =>
  first.flatMap((one) =>
    second.flatMap((other) => [stacked(one, other, gap), beside(one, other, gap)]),
  );
