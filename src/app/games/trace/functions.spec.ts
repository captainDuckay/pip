import { TRACE_PATHS } from '../../rounds/paths';
import { advance, isAtGoal, settled, shareDone, trackOf, tracksOf } from './functions';

describe('trackOf', () => {
  it('leaves a point at every unit, around corners too', () => {
    const track = trackOf([
      [0, 0],
      [2.5, 0],
      [2.5, 2.5],
    ]);
    expect(track).toEqual([
      [0, 0],
      [1, 0],
      [2, 0],
      [2.5, 0.5],
      [2.5, 1.5],
      [2.5, 2.5],
    ]);
  });
});

describe('advance', () => {
  const road = trackOf([
    [0, 0],
    [40, 0],
  ]);

  it('follows a finger along the path', () => {
    expect(advance(road, 0, [6, 3], 10)).toBe(6);
  });

  it('stays when the finger strays too far', () => {
    expect(advance(road, 5, [8, 30], 10)).toBe(5);
  });

  it('never goes back', () => {
    expect(advance(road, 20, [5, 0], 10)).toBe(20);
  });

  it('does not jump to where the path comes back', () => {
    const thereAndBack = trackOf([
      [0, 0],
      [40, 0],
      [40, 8],
      [0, 8],
    ]);
    expect(advance(thereAndBack, 2, [2, 8], 10)).toBeLessThan(20);
  });
});

describe('every path', () => {
  it.each(Object.entries(TRACE_PATHS))('%s can be followed to its end', (_, path) => {
    const tracks = tracksOf(path);
    const TIGHTEST_REACH = 9;
    let step = { stroke: 0, along: 0 };
    let last = -1;
    while (!isAtGoal(tracks, step)) {
      const share = shareDone(tracks, step);
      expect(share).toBeGreaterThan(last);
      last = share;
      const track = tracks[step.stroke];
      const finger = track[Math.min(track.length - 1, step.along + 5)];
      const along = advance(track, step.along, finger, TIGHTEST_REACH);
      step = settled(tracks, { ...step, along });
    }
    expect(shareDone(tracks, step)).toBe(1);
  });
});
