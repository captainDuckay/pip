import { beside, bestFit, grid, grids, stacked, together } from './functions';

const card = { width: 10, height: 10 };
const small = { width: 4, height: 6 };

describe('bestFit', () => {
  const wide = { width: 100, height: 20 };
  const tall = { width: 20, height: 100 };

  it('picks the layout that suits the box', () => {
    expect(bestFit([wide, tall], { width: 1000, height: 300 }, 1, 20)).toEqual({
      index: 0,
      pitch: 10,
    });
    expect(bestFit([wide, tall], { width: 300, height: 1000 }, 1, 20).index).toBe(1);
  });

  it('fills whole device pixels', () => {
    expect(bestFit([wide], { width: 350, height: 300 }, 2, 20).pitch).toBe(3.5);
    expect(bestFit([wide], { width: 350, height: 300 }, 1, 20).pitch).toBe(4);
  });

  it('never grows past the largest pitch', () => {
    expect(bestFit([card], { width: 1000, height: 1000 }, 2, 8).pitch).toBe(8);
  });
});

describe('grid', () => {
  it('stands things on the ground of their row and centres the last one', () => {
    const { width, height, places } = grid([card, small, card], 2, 2);
    expect([width, height]).toEqual([22, 22]);
    expect(places).toEqual([
      { x: 0, y: 0 },
      { x: 15, y: 4 },
      { x: 6, y: 12 },
    ]);
  });

  it('offers no grid with a row that is mostly empty', () => {
    const columns = grids([card, card, card, card], 0).map(({ width }) => width / card.width);
    expect(columns).toEqual([4, 2, 1]);
  });
});

describe('together', () => {
  const one = grid([card], 1, 0);
  const two = grid([card, card], 2, 0);

  it('sets one group over the other, both in the middle', () => {
    expect(stacked(one, two, 5)).toEqual({
      width: 20,
      height: 25,
      places: [
        { x: 5, y: 0 },
        { x: 0, y: 15 },
        { x: 10, y: 15 },
      ],
    });
  });

  it('sets one group beside the other', () => {
    expect(beside(one, two, 5)).toMatchObject({ width: 35, height: 10 });
  });

  it('keeps the places of the first group first', () => {
    for (const { places } of together([one], [two], 5)) expect(places).toHaveLength(3);
  });
});
