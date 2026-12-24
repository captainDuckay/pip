import { headroom, seatOf, spotUnder } from './functions';

const spot = (x: number, y = 0) => ({ x, y, width: 40, height: 40 });

describe('spotUnder', () => {
  const spots = [spot(0), spot(60)];

  it('catches a piece that is let go of nearby', () => {
    expect(spotUnder(spot(12, 20), spots)).toBe(0);
    expect(spotUnder(spot(50, -10), spots)).toBe(1);
  });

  it('leaves a piece that is far from every spot', () => {
    expect(spotUnder(spot(30, 90), spots)).toBeNull();
    expect(spotUnder(spot(0), [])).toBeNull();
  });
});

describe('seatOf', () => {
  const hat = { width: 20, height: 20 };

  it('puts a piece in the middle of its spot', () => {
    expect(seatOf('inside', spot(10, 10), hat)).toEqual({ x: 20, y: 20 });
  });

  it('puts a hat on top, in the room that was kept for it', () => {
    expect(seatOf('above', spot(10, headroom(hat)), hat)).toEqual({ x: 20, y: 0 });
  });
});
