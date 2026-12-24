import { seededRandom } from './functions';

describe('seededRandom', () => {
  it('gives the same numbers for the same seed', () => {
    const [a, b, other] = [seededRandom(3), seededRandom(3), seededRandom(4)];
    const first = [a(), a(), a()];
    expect([b(), b(), b()]).toEqual(first);
    expect(other()).not.toBe(first[0]);
    expect(first.every((n) => n >= 0 && n < 1)).toBe(true);
  });
});
