import { Bitmap } from '@captainduckay/relief';

interface Block {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  bottom: number;
}

/** A shape as few upright rectangles, each as tall as its columns stay the same. */
function blocksOf(shape: Bitmap): Block[] {
  const blocks: Block[] = [];
  let above: Block[] = [];
  for (let y = 0; y < shape.height; y++) {
    const row: Block[] = [];
    for (let x = 0; x < shape.width; x++) {
      if (!shape.get(x, y)) continue;
      const left = x;
      while (shape.get(x, y)) x++;
      const known = above.find((block) => block.left === left && block.right === x);
      const block = known ?? { left, right: x, top: y, bottom: y };
      block.bottom = y + 1;
      if (!known) blocks.push(block);
      row.push(block);
    }
    above = row;
  }
  return blocks;
}

/** The path of an SVG that covers exactly the lit tiles of a shape, one unit to a tile. */
export const pathOf = (shape: Bitmap): string =>
  blocksOf(shape)
    .map(({ left, right, top, bottom }) => `M${left} ${top}H${right}V${bottom}H${left}Z`)
    .join('');

/** Tiles of bare paper around a drawing, like the edge of a sticker. */
export const PAPER_EDGE = 1;

const paths = new WeakMap<Bitmap, string>();

/** The paper under a drawing of this shape, with its edge. Its origin is that of the edge. */
export function paperPath(shape: Bitmap): string {
  const known = paths.get(shape);
  if (known !== undefined) return known;
  const path = pathOf(shape.dilate(PAPER_EDGE));
  paths.set(shape, path);
  return path;
}
