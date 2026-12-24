import { swapped } from './functions';

describe('swapped', () => {
  it('moves the buckets at two places, and no other', () => {
    expect(swapped([0, 1, 2], [0, 2])).toEqual([2, 1, 0]);
  });

  it('goes by where the buckets are now, not where they began', () => {
    expect(swapped(swapped([0, 1, 2], [0, 1]), [1, 2])).toEqual([2, 0, 1]);
  });
});
