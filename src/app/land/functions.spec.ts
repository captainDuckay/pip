import { eggOfLevel, pathOfStones } from './functions';

describe('pathOfStones', () => {
  it('turns back at the end of a row', () => {
    const { places } = pathOfStones(6, 3);
    expect(places[3].x).toBe(places[2].x);
    expect(places[3].y).toBeGreaterThan(places[2].y);
    expect(places[5].x).toBe(places[0].x);
  });

  it('keeps every stone on the board', () => {
    for (const columns of [2, 3, 4, 6]) {
      const { width, height, places } = pathOfStones(12, columns);
      for (const { x, y } of places) {
        expect(x + 40).toBeLessThanOrEqual(width);
        expect(y + 40).toBeLessThanOrEqual(height);
      }
    }
  });
});

describe('eggOfLevel', () => {
  it('is drawn for every number', () => {
    for (const isOpen of [true, false]) {
      const eggs = Array.from({ length: 12 }, (_, i) =>
        eggOfLevel(i + 1, isOpen).tiles.data.join(''),
      );
      expect(new Set(eggs).size).toBe(12);
    }
  });
});
