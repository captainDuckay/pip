import { drawHold } from './functions';

describe('drawHold', () => {
  it('fills up while it is held', () => {
    const [start, half, full] = [0, 0.5, 1].map((share) => drawHold('Grown-ups', share));
    expect(half.litCount()).toBeGreaterThan(start.litCount());
    expect(full.litCount()).toBeGreaterThan(half.litCount());
    expect(full.width).toBe(start.width);
  });
});
