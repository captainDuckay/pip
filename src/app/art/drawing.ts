import { Bitmap, PATTERNS, Pattern } from '@captainduckay/relief';
import { PICTURE_UNITS } from './constants';
import { Shape } from './types';

/** Units of outline: two tiles thick at the usual size, like the stems of Relief Sans. */
const LINE_UNITS = 1.75;

/**
 * A picture built from shapes laid over each other, at any size. A small and a
 * large one are both drawn afresh, so the large one has more detail, not larger tiles.
 */
export class Drawing {
  readonly bitmap: Bitmap;
  /** Everything the shapes have covered, lit or blank: the outline of the paper it is cut from. */
  readonly shape: Bitmap;
  readonly #unit: number;
  readonly #line: number;

  constructor(side: number) {
    this.bitmap = new Bitmap(side, side);
    this.shape = new Bitmap(side, side);
    this.#unit = side / PICTURE_UNITS;
    this.#line = Math.max(1, Math.round(LINE_UNITS * this.#unit));
  }

  ink(...shapes: readonly Shape[]): this {
    return this.#fill(this.#cover(shapes), () => 1);
  }

  paper(...shapes: readonly Shape[]): this {
    return this.#fill(this.#cover(shapes), () => 0);
  }

  /** The shapes joined into one, blank inside, hiding what is behind it. */
  outline(...shapes: readonly Shape[]): this {
    return this.pattern(null, ...shapes);
  }

  /** Like {@link outline}, with a pattern inside. */
  pattern(pattern: Pattern | null, ...shapes: readonly Shape[]): this {
    const area = this.#cover(shapes);
    const inside = this.#shrink(area);
    return this.#fill(area, (x, y) => {
      if (!inside.get(x, y)) return 1;
      return pattern && (pattern[y % 8] >> (7 - (x % 8))) & 1 ? 1 : 0;
    });
  }

  grey(...shapes: readonly Shape[]): this {
    return this.pattern(PATTERNS.gray, ...shapes);
  }

  /** Solid, with a line of space around it to keep it apart from what is behind. */
  raised(...shapes: readonly Shape[]): this {
    const area = this.#cover(shapes);
    this.bitmap.blit(area.dilate(1), -1, -1, 'clear');
    return this.#fill(area, () => 1);
  }

  #cover(shapes: readonly Shape[]): Bitmap {
    const { width, height } = this.bitmap;
    const area = new Bitmap(width, height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const atX = (x + 0.5) / this.#unit;
        const atY = (y + 0.5) / this.#unit;
        if (shapes.some((shape) => shape(atX, atY))) area.set(x, y);
      }
    }
    return area;
  }

  #shrink(area: Bitmap): Bitmap {
    const inside = new Bitmap(area.width, area.height);
    const reach = this.#line;
    for (let y = 0; y < area.height; y++) {
      for (let x = 0; x < area.width; x++) {
        if (area.get(x, y) && this.#isDeep(area, x, y, reach)) inside.set(x, y);
      }
    }
    return inside;
  }

  #isDeep(area: Bitmap, x: number, y: number, reach: number): boolean {
    for (let dy = -reach; dy <= reach; dy++) {
      for (let dx = -reach; dx <= reach; dx++) {
        if (dx * dx + dy * dy <= reach * reach && !area.get(x + dx, y + dy)) return false;
      }
    }
    return true;
  }

  #fill(area: Bitmap, inkAt: (x: number, y: number) => 0 | 1): this {
    for (let y = 0; y < area.height; y++) {
      for (let x = 0; x < area.width; x++) {
        if (area.get(x, y)) this.bitmap.set(x, y, inkAt(x, y));
      }
    }
    this.shape.blit(area, 0, 0);
    return this;
  }
}
