import { seededRandom } from '../random/functions';
import { drawFlakes, hasLanded, throwFlakes } from './functions';

const plane = { width: 120, height: 80 };

describe('confetti', () => {
  const flakes = throwFlakes(plane, seededRandom(4));

  it('starts above the plane, falls through it and is gone', () => {
    expect(drawFlakes(flakes, plane, 0).litCount()).toBe(0);
    expect(drawFlakes(flakes, plane, 30).litCount()).toBeGreaterThan(0);
    expect(hasLanded(flakes, plane.height, 30)).toBe(false);
    expect(hasLanded(flakes, plane.height, 200)).toBe(true);
    expect(drawFlakes(flakes, plane, 200).litCount()).toBe(0);
  });

  it('is empty on a plane without a size', () => {
    expect(throwFlakes({ width: 0, height: 0 }, seededRandom(1))).toEqual([]);
  });
});
