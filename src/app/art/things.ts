import {
  both,
  box,
  curve,
  oval,
  polygon,
  ringOfDiscs,
  spikes,
  stroke,
  union,
  within,
  without,
} from './shapes';
import { Artist } from './types';

const apple: Artist = (d) => {
  d.ink(stroke(2, [16, 10], [15.4, 5], [17, 1.6]));
  d.ink(oval(22, 5, 4.6, 2.2, -24));
  d.outline(union(both(oval(11, 18, 8.6, 9.6)), both(oval(12.6, 23, 6, 7.4))));
  d.ink(stroke(1.6, ...curve(11, 18, 4.4, 5.4, 170, 240)));
};

const banana: Artist = (d) => {
  d.outline(without(oval(12, 9, 18, 19), oval(9.4, 3, 17, 17), box(0, 0, 32, 5)));
  d.ink(box(25.4, 1.6, 4, 4.6, 1), polygon([0, 24], [3.6, 21.4], [4.6, 25]));
  d.ink(stroke(1.3, ...curve(10.4, 7, 16.4, 17, 14, 80)));
};

const strawberry: Artist = (d) => {
  d.ink(
    union(both(oval(10.4, 14, 7.6, 6.6)), polygon([3.6, 16], [28.4, 16], [17.6, 31], [14.4, 31])),
  );
  for (const [x, y] of [
    [8, 14],
    [16, 15.4],
    [24, 14],
    [12, 19.6],
    [20, 19.6],
    [16, 24.6],
  ]) {
    d.paper(oval(x, y, 1, 1.4));
  }
  d.raised(spikes(16, 7.4, 7, 8.4, 3.4), stroke(2, [16, 6], [16, 1.4]));
};

const pear: Artist = (d) => {
  d.ink(stroke(2, [16, 8], [16.6, 1.4]), oval(21.4, 3.6, 4.2, 1.9, -20));
  d.outline(
    oval(16, 21.4, 10.4, 9.6),
    oval(16, 11, 5.8, 6.4),
    polygon([10.8, 12], [21.2, 12], [25, 18], [7, 18]),
  );
  d.ink(oval(11.6, 23, 0.9, 1.2), oval(14.6, 26, 0.9, 1.2), oval(11, 18.6, 0.9, 1.2));
};

const carrot: Artist = (d) => {
  d.ink(
    stroke(2.6, [21, 10], [20, 2]),
    stroke(2.6, [22, 10], [26.4, 2.6]),
    stroke(2.6, [22, 11], [30, 8]),
  );
  d.outline(polygon([14.6, 9.6], [19, 7.4], [24.6, 13], [22.4, 17.4], [4, 30.4], [1.6, 28]));
  d.ink(
    stroke(1.5, [13, 13.4], [16.4, 16.4]),
    stroke(1.5, [17, 21], [14, 18.6]),
    stroke(1.5, [8, 20.6], [10.8, 23]),
  );
};

const cake: Artist = (d) => {
  d.ink(box(15, 4.6, 2.4, 8), oval(16.2, 2.6, 1.6, 2.4));
  d.outline(box(4, 12, 24, 16, 3));
  d.ink(box(4, 14, 24, 3.4), ...[7.4, 13.2, 19, 24.6].map((x) => oval(x, 17.4, 2.6, 3.4)));
  d.ink(box(1, 28, 30, 2.4, 1));
};

const icecream: Artist = (d) => {
  d.outline(polygon([7.4, 15], [24.6, 15], [16, 31.4]));
  d.ink(stroke(1.2, [11, 16], [19, 26]), stroke(1.2, [21, 16], [13, 26]));
  d.outline(oval(16, 10.4, 9.6, 8.4));
  d.ink(oval(16, 2.2, 2.1), ...[9, 13.8, 18.4, 23].map((x) => oval(x, 15.6, 2.4, 2.6)));
};

const cheese: Artist = (d) => {
  d.outline(polygon([1, 16], [20, 4], [31, 12], [31, 27], [1, 27]));
  d.ink(stroke(1.7, [2, 16], [30, 16]));
  d.ink(
    oval(8, 21.6, 2.4, 2.2),
    oval(17.6, 23, 1.8),
    oval(24.6, 20.4, 2.6, 2.2),
    oval(20, 10.6, 2, 1.4),
  );
};

const car: Artist = (d) => {
  d.outline(polygon([7, 14], [11, 6], [21, 6], [26, 14]));
  d.ink(box(15.2, 6, 1.7, 9));
  d.outline(box(1, 13, 30, 11, 4));
  d.ink(box(1.6, 17.4, 4, 2.4, 1), box(26.4, 17.4, 4, 2.4, 1));
  d.raised(both(oval(8.6, 24.4, 4.6)));
  d.paper(both(oval(8.6, 24.4, 1.7)));
};

const bus: Artist = (d) => {
  d.outline(box(1, 5, 30, 20, 3));
  d.outline(...[4, 11.4, 18.8].map((x) => box(x, 8.6, 6, 6.4, 1)));
  d.outline(box(25, 8.6, 6, 13));
  d.ink(box(2, 17.4, 22, 1.8));
  d.raised(both(oval(8, 25.4, 4)));
  d.paper(both(oval(8, 25.4, 1.4)));
};

const train: Artist = (d) => {
  d.ink(box(22, 3, 5, 9), box(20.6, 1.6, 7.8, 2.6, 1));
  d.outline(box(2, 4, 13, 19, 1));
  d.ink(box(0.6, 2.4, 16, 2.6, 1));
  d.outline(box(5, 8, 7, 6));
  d.outline(box(13, 11, 17, 12, 3));
  d.ink(box(17.4, 11, 1.7, 12), polygon([28, 23], [32, 28.6], [26, 28.6]));
  d.raised(oval(8, 25.6, 4.6), oval(18, 26.6, 3.4), oval(25, 26.6, 3.4));
  d.paper(oval(8, 25.6, 1.6), oval(18, 26.6, 1), oval(25, 26.6, 1));
};

const boat: Artist = (d) => {
  d.ink(box(15, 1, 2, 20));
  d.outline(polygon([18, 3], [29, 18.4], [18, 18.4]));
  d.grey(polygon([14, 6], [14, 18.4], [4.6, 18.4]));
  d.ink(polygon([1.6, 20.6], [30.4, 20.6], [25.4, 28], [6.6, 28]));
  d.ink(
    stroke(1.5, [1, 30.6], [6, 29.6], [11, 30.8], [16, 29.8], [21, 30.8], [26, 29.8], [31, 30.6]),
  );
};

const plane: Artist = (d) => {
  d.outline(box(1, 11, 30, 10, 5), polygon([1.4, 15], [0.6, 3], [6, 3], [12, 12]));
  d.raised(polygon([12, 18], [20, 18], [13.4, 30], [8.4, 30]));
  d.ink(...[11.4, 15.6, 19.8].map((x) => oval(x, 14.6, 1.2)));
  d.ink(polygon([24, 12.4], [28, 13], [30, 15.6], [24, 15.6]));
};

const rocket: Artist = (d) => {
  d.raised(both(polygon([9, 17], [2.6, 23], [2.6, 28.4], [10, 25])));
  d.outline(without(oval(16, 16, 8.4, 15.6), box(0, 26, 32, 6)));
  d.ink(within(oval(16, 16, 8.4, 15.6), box(0, 0, 32, 7)));
  d.outline(oval(16, 13.6, 4.2));
  d.ink(oval(16, 13.6, 1.4), box(12, 24, 8, 2.6));
  d.ink(polygon([13, 27.6], [19, 27.6], [16, 32]));
};

const ball: Artist = (d) => {
  d.outline(oval(16, 16, 14));
  d.ink(within(oval(16, 16, 13), without(oval(16, 16, 7, 16), oval(16, 16, 3.4, 16))));
  d.ink(within(oval(16, 16, 13), without(oval(16, 16, 32, 5.4), oval(16, 16, 32, 2))));
};

const balloon: Artist = (d) => {
  d.ink(stroke(1.3, [16, 24], [14.4, 27], [17, 29], [16, 32]));
  d.ink(polygon([12.8, 26.4], [19.2, 26.4], [16, 20]));
  d.outline(oval(16, 12, 10.8, 11.8));
  d.ink(stroke(1.7, ...curve(16, 12, 6.4, 7.4, 190, 250)));
};

const hat: Artist = (d) => {
  d.outline(box(8, 4, 16, 21, 2));
  d.ink(box(8, 17.4, 16, 4.4));
  d.ink(box(1, 23.6, 30, 4, 2));
};

const shoe: Artist = (d) => {
  d.outline(polygon([3, 7], [13.6, 7], [16, 15.4], [27, 18], [30.4, 22], [30.4, 26], [3, 26]));
  d.ink(box(1.6, 24.4, 29.4, 4, 1.6));
  d.ink(stroke(1.7, [12, 11.6], [17, 9.6]), stroke(1.7, [13.6, 15], [18.6, 12.6]));
  d.ink(within(oval(29, 24, 7), polygon([20, 16], [27, 18], [30.4, 22], [30.4, 26], [20, 26])));
};

const sock: Artist = (d) => {
  d.outline(box(9, 2, 12, 20, 1), oval(10.6, 23, 8, 6.4), box(9, 16, 12, 13.4, 4));
  d.ink(box(9, 2, 12, 4), box(9, 9, 12, 2.4), box(9, 14, 12, 2.4));
  d.ink(within(oval(5, 25, 5, 6), oval(10.6, 23, 8, 6.4)));
};

const shirt: Artist = (d) => {
  d.outline(
    polygon(
      [10, 3],
      [22, 3],
      [31, 10],
      [26.6, 16],
      [23.6, 14],
      [23.6, 29],
      [8.4, 29],
      [8.4, 14],
      [5.4, 16],
      [1, 10],
    ),
  );
  d.outline(oval(16, 3, 4.6, 4.4));
  d.paper(box(0, 0, 32, 2.6));
  d.ink(box(8.4, 17, 15.2, 2.4), box(8.4, 22, 15.2, 2.4));
};

const cup: Artist = (d) => {
  d.outline(oval(24.6, 17.4, 5.6, 5.6));
  d.paper(oval(24.6, 17.4, 2.8));
  d.outline(box(4, 9, 19, 19, 4), box(4, 9, 19, 8));
  d.ink(
    stroke(1.6, [9.6, 6.4], [8.6, 4.4], [10.4, 1.6]),
    stroke(1.6, [16, 6.4], [15, 4.4], [16.8, 1.6]),
  );
  d.ink(oval(13.4, 18, 3, 3));
};

const umbrella: Artist = (d) => {
  d.ink(stroke(2, [16, 4], [16, 26], ...curve(19, 26, 3, 3.6, 180, 20)), box(15, 0.6, 2, 4));
  d.outline(
    without(
      within(oval(16, 17, 15, 14), box(0, 0, 32, 17)),
      ...[6, 16, 26].map((x) => oval(x, 18, 4.9, 2.8)),
    ),
  );
  d.ink(stroke(1.5, [16, 4], [11, 15.6]), stroke(1.5, [16, 4], [21, 15.6]));
};

const key: Artist = (d) => {
  d.ink(without(oval(9, 16, 8.4), oval(9, 16, 3.8)));
  d.ink(box(16, 14, 15, 4, 1), box(22, 16, 3, 7), box(27.4, 16, 3, 8.4));
};

const bed: Artist = (d) => {
  d.ink(box(1, 6, 3.4, 22, 1), box(27.6, 14, 3.4, 14, 1));
  d.outline(box(3, 12, 10, 8, 3));
  d.grey(box(3, 17, 26, 7));
};

const bell: Artist = (d) => {
  d.ink(oval(16, 28, 3), oval(16, 3.4, 2.4));
  d.outline(
    oval(16, 13, 8.6, 9.4),
    box(7.4, 13, 17.2, 11),
    polygon([7.4, 17], [24.6, 17], [29, 25], [3, 25]),
  );
  d.ink(box(2, 23, 28, 3.4, 1.6), stroke(1.6, ...curve(16, 13, 5, 5.6, 185, 250)));
};

const drum: Artist = (d) => {
  d.ink(stroke(2, [2, 2], [13, 9]), stroke(2, [30, 2], [19, 9]), oval(13, 9, 2), oval(19, 9, 2));
  d.outline(box(3, 13, 26, 14), oval(16, 26.6, 13, 4.4));
  d.ink(stroke(1.5, [4, 14], [9.6, 28], [16, 15], [22.4, 28], [28, 14]));
  d.outline(oval(16, 13.4, 13, 4.4));
};

const sun: Artist = (d) => {
  d.ink(spikes(16, 16, 10, 16, 9.6));
  d.outline(oval(16, 16, 9.6));
};

const cloud: Artist = (d) => {
  d.outline(
    oval(9, 19, 7.6, 6.6),
    oval(15, 13, 7.6, 7.6),
    oval(23, 18, 7.8, 7.4),
    box(8, 17, 16, 8.4),
  );
};

const tree: Artist = (d) => {
  d.ink(box(13.4, 20, 5.2, 11.4, 1));
  d.outline(ringOfDiscs(16, 12, 7, 6.8, 5.4, 6, -90), oval(16, 12, 8, 7));
  d.ink(oval(11, 10, 1.6), oval(19.6, 8, 1.6), oval(17, 14.6, 1.6), oval(23, 13.6, 1.6));
};

const flower: Artist = (d) => {
  d.ink(stroke(2.2, [16, 17], [16, 31]));
  d.ink(oval(11, 27, 4.6, 2, 24), oval(21, 25, 4.6, 2, -24));
  d.outline(ringOfDiscs(16, 10, 6, 6, 6, 4.4, -90));
  d.ink(oval(16, 10, 3.6));
};

const mushroom: Artist = (d) => {
  d.outline(box(11, 15, 10, 15, 3));
  d.ink(within(oval(16, 17, 15, 15), box(0, 0, 32, 18.4)));
  d.paper(oval(9, 12.6, 2.8, 2.6), oval(17.4, 7.6, 2.8, 2.4), oval(24.4, 13.4, 2.4));
};

const leaf: Artist = (d) => {
  d.outline(within(oval(7.4, 9, 19.6), oval(24.6, 23, 19.6)));
  d.ink(stroke(1.7, [2, 30], [25, 7]));
  d.ink(stroke(1.3, [12, 20], [12, 13]), stroke(1.3, [17, 15], [17, 8.6]));
  d.ink(stroke(1.3, [12, 20], [19, 20]), stroke(1.3, [17, 15], [23.6, 15]));
};

const house: Artist = (d) => {
  d.ink(box(22, 3, 4, 9));
  d.outline(box(4.6, 13, 22.8, 17));
  d.raised(polygon([16, 1], [31.6, 15.4], [0.4, 15.4]));
  d.paper(oval(16, 10.4, 2.4));
  d.ink(box(13, 21, 6, 9, 1));
  d.outline(both(box(6.6, 19, 5, 5)));
};

const basket: Artist = (d) => {
  d.ink(without(oval(16, 15, 12, 13.4), oval(16, 15, 9.4, 10.8), box(0, 15, 32, 17)));
  d.outline(polygon([2.6, 15], [29.4, 15], [25.6, 30], [6.4, 30]));
  d.ink(box(1, 13.4, 30, 3.6, 1.6));
  d.ink(
    ...[8.6, 14.2, 19.8].map((x) => box(x, 19, 3.4, 2.4)),
    ...[11.4, 17].map((x) => box(x, 24, 3.4, 2.4)),
  );
};

const garage: Artist = (d) => {
  d.raised(polygon([16, 2], [31.4, 10], [31.4, 13], [0.6, 13], [0.6, 10]));
  d.outline(box(2.6, 12, 26.8, 18.4));
  d.outline(box(7, 17, 18, 13.4));
  d.ink(...[20, 23.4, 26.8].map((y) => box(7, y, 18, 1.4)));
};

const cupboard: Artist = (d) => {
  d.outline(box(4, 2, 24, 27, 1));
  d.ink(box(15.2, 2, 1.7, 26), both(oval(12.6, 16, 1.2, 2)));
  d.ink(box(2, 1, 28, 3.4, 1), both(box(6, 28, 4, 3.4)));
};

const barn: Artist = (d) => {
  d.outline(box(3, 13, 26, 17.4));
  d.raised(polygon([16, 1], [26, 5.6], [31.4, 14.6], [0.6, 14.6], [6, 5.6]));
  d.paper(box(13.4, 7, 5.2, 4.4));
  d.outline(box(9, 18, 14, 12.4));
  d.ink(stroke(1.5, [10, 19], [22, 29.6]), stroke(1.5, [22, 19], [10, 29.6]));
};

const snowman: Artist = (d) => {
  d.ink(both(stroke(1.6, [8, 20], [2, 15.6])));
  d.outline(oval(16, 23.4, 9.6, 8));
  d.outline(oval(16, 12, 6.8, 6.4));
  d.ink(box(11, 0.6, 10, 6, 1), box(8.4, 5.4, 15.2, 2.2, 1));
  d.ink(both(oval(13.4, 11, 1)), polygon([15.4, 12.6], [21.4, 14], [15.4, 15.2]));
  d.ink(oval(16, 21, 1.2), oval(16, 25.4, 1.2));
};

const snowflake: Artist = (d) => {
  for (const turn of [0, 60, 120]) {
    const cos = Math.cos((turn * Math.PI) / 180);
    const sin = Math.sin((turn * Math.PI) / 180);
    const at = (along: number, aside: number) =>
      [16 + aside * cos - along * sin, 16 + aside * sin + along * cos] as const;
    d.ink(stroke(2, at(-14.6, 0), at(14.6, 0)));
    for (const end of [-1, 1]) {
      d.ink(stroke(1.7, at(13 * end, -4.4), at(8.4 * end, 0), at(13 * end, 4.4)));
    }
  }
};

const shell: Artist = (d) => {
  d.outline(
    within(oval(16, 18, 15, 15), box(0, 0, 32, 24)),
    polygon([4, 22], [28, 22], [20, 28], [12, 28]),
    box(11, 25, 10, 5, 1),
  );
  d.ink(stroke(1.5, [16, 26], [16, 5]), both(stroke(1.5, [14.6, 26], [9, 7.4])));
  d.ink(both(stroke(1.5, [13, 26], [4, 14])));
};

const cactus: Artist = (d) => {
  d.outline(
    box(12, 2, 8, 28, 4),
    box(3, 10, 6, 11, 3),
    box(3, 16, 12, 6, 3),
    box(23, 7, 6, 11, 3),
    box(17, 13, 12, 6, 3),
  );
  d.ink(
    stroke(1.2, [16, 7], [16, 10]),
    stroke(1.2, [16, 14], [16, 17]),
    stroke(1.2, [16, 21], [16, 24]),
  );
  d.ink(box(4, 28.4, 24, 2.6, 1));
};

const fir: Artist = (d) => {
  d.ink(box(13.6, 25, 4.8, 6));
  d.raised(polygon([16, 9], [29, 27], [3, 27]));
  d.raised(polygon([16, 4], [26, 19], [6, 19]));
  d.raised(polygon([16, 0.5], [22.6, 11], [9.4, 11]));
};

export const THINGS = {
  apple,
  banana,
  strawberry,
  pear,
  carrot,
  cake,
  icecream,
  cheese,
  car,
  bus,
  train,
  boat,
  plane,
  rocket,
  ball,
  balloon,
  drum,
  bell,
  hat,
  shoe,
  sock,
  shirt,
  cup,
  umbrella,
  key,
  bed,
  sun,
  cloud,
  tree,
  fir,
  flower,
  mushroom,
  leaf,
  cactus,
  shell,
  snowflake,
  snowman,
  house,
  barn,
  basket,
  garage,
  cupboard,
} as const satisfies Record<string, Artist>;
