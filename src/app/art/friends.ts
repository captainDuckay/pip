import { ears, eyes, legs, mouth, nose, sideEye, sittingBody, smile } from './features';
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

const chick: Artist = (d, mood) => {
  d.ink(both(stroke(1.6, [12.5, 27], [12.5, 31], [10, 31])));
  d.ink(stroke(1.6, [16, 5], [14.4, 1.2]), stroke(1.6, [16, 5], [18.8, 1.8]));
  d.outline(oval(16, 16.6, 12.6, 12));
  d.ink(eyes(13, 5, mood, 1.8));
  d.ink(polygon([12.4, 16], [19.6, 16], [16, 20.6]));
  d.ink(both(stroke(1.6, ...curve(4.4, 20.4, 4, 4, 70, -50))));
};

const cat: Artist = (d, mood) => {
  d.ink(stroke(2.4, [22, 29], [28, 28], [29, 21]));
  sittingBody(d);
  d.outline(oval(16, 14, 12, 9.5), ears([4.2, 14], [4.6, 1.5], [14, 6.5]));
  d.ink(ears([6.6, 8], [6.8, 5], [10, 6.8]));
  d.ink(stroke(1.6, [16, 5], [16, 8.5]), both(stroke(1.6, [12.6, 6], [12.6, 8.2])));
  d.ink(eyes(13.5, 5.2, mood));
  d.ink(polygon([14, 16.2], [18, 16.2], [16, 18.6]), mouth(18.8, 3.4));
  d.ink(both(union(stroke(1, [0.5, 14], [5.5, 15.2]), stroke(1, [0.5, 19.5], [5.5, 17.8]))));
};

const dog: Artist = (d, mood) => {
  d.ink(stroke(2.4, [22, 29], [27.5, 27], [29, 21]));
  sittingBody(d);
  d.outline(oval(16, 12.8, 10.6, 11));
  d.ink(within(oval(21.6, 9.4, 4.4, 5), oval(16, 12.8, 10, 10.4)));
  d.raised(both(oval(4.6, 13, 3.4, 8.6, 12)));
  d.ink(sideEye(11, 10, mood));
  d.paper(sideEye(21, 10, mood));
  d.ink(nose(15.4, 3.2, 2.2), stroke(1.2, [16, 17], [16, 19.4]), mouth(18.8, 6));
};

const rabbit: Artist = (d, mood) => {
  sittingBody(d, 7);
  d.outline(both(oval(11, 7, 3.4, 7.5, -8)));
  d.ink(both(oval(11, 7.4, 1, 4.6, -8)));
  d.outline(oval(16, 18, 9.5, 7.8));
  d.ink(eyes(16.5, 4.6, mood));
  d.ink(nose(19.4, 1.6, 1.2), stroke(1.1, [16, 20], [16, 21.5]), mouth(21, 3.4));
  d.ink(both(stroke(1, [2.5, 18], [6.5, 19])), both(stroke(1, [3, 22.5], [7, 21.2])));
};

const cow: Artist = (d, mood) => {
  sittingBody(d, 8.4);
  d.ink(within(oval(12, 25, 3, 3), oval(16, 26, 7, 6)));
  d.outline(both(polygon([7.6, 7], [4.4, 0.4], [12, 3])));
  d.raised(both(oval(3.6, 10.4, 3.4, 2, 14)));
  d.outline(oval(16, 11, 10, 9.4));
  d.ink(within(oval(22, 7, 5.4, 5.4), oval(16, 11, 9.4, 8.8)));
  d.ink(sideEye(11, 9, mood));
  d.paper(sideEye(21, 8.8, mood));
  d.outline(oval(16, 17.4, 10.4, 5.4));
  d.ink(both(oval(11.6, 16.8, 1.3, 1.6)));
};

const pig: Artist = (d, mood) => {
  d.ink(stroke(1.6, [23, 26], [26, 24], [27, 27], [29.5, 24.5]));
  sittingBody(d, 8.2);
  d.outline(oval(16, 13.5, 11.5, 10));
  d.raised(ears([5, 10], [4.4, 1.5], [12.4, 4.4]));
  d.ink(eyes(11.6, 6.2, mood));
  d.outline(oval(16, 16.6, 5.8, 4));
  d.ink(both(oval(13.9, 16.6, 1.1, 1.8)), smile(16, 20.6, 5, 1.5));
};

const sheep: Artist = (d, mood) => {
  d.ink(legs(10, 25, 3, 7));
  d.outline(ringOfDiscs(16, 15, 9, 9, 8, 5.4, -90), oval(16, 15, 9, 8));
  d.ink(both(oval(8, 14.5, 3.4, 1.8, 24)));
  d.ink(oval(16, 16.4, 6.6, 7.4));
  d.paper(eyes(14.8, 2.9, mood, 1.4));
  d.paper(both(oval(14.8, 20, 0.7, 0.9)));
};

const horse: Artist = (d, mood) => {
  d.ink(stroke(3, [5, 16], [1.8, 20], [2.4, 26]));
  d.outline(...[5, 9.4, 17, 21.4].map((x) => box(x, 20, 3.6, 11.4)));
  d.outline(
    oval(13.6, 17.6, 9.8, 5.4),
    polygon([14.6, 16], [20.4, 4], [27, 6], [24.4, 19]),
    oval(23.4, 6.8, 4.4, 4),
    polygon([22, 4], [27, 4.6], [31.6, 11], [29, 14.4], [22.6, 11]),
    polygon([19.6, 5], [21.4, 0.4], [24.4, 4.4]),
  );
  d.ink(stroke(3, [19.4, 2.6], [16, 8], [13.6, 13.4]));
  d.ink(sideEye(24.6, 7, mood, 1.2), oval(29, 11.4, 0.7));
};

const duck: Artist = (d, mood) => {
  d.outline(oval(14, 22, 13, 8), polygon([0.5, 14], [8, 17], [4, 25]));
  d.outline(oval(20, 9.6, 7.6, 7.6));
  d.paper(within(oval(18, 17, 7, 4), oval(14, 22, 11.4, 6.6)));
  d.grey(polygon([26.4, 8], [32, 9.6], [32, 12], [26, 13.4]));
  d.ink(sideEye(21.6, 8.4, mood));
  d.ink(stroke(1.6, ...curve(12, 21, 6, 4.4, 200, 20)));
};

const hen: Artist = (d, mood) => {
  d.ink(stroke(1.5, [13, 27], [13, 31], [16, 31]), stroke(1.5, [18, 27], [18, 31], [21, 31]));
  d.raised(union(oval(3, 11, 3), oval(3.6, 16, 3.2), oval(6, 20, 3)));
  d.outline(
    oval(14, 21, 11, 7.6),
    polygon([15, 20], [18, 7], [26, 9], [24.6, 22]),
    oval(22, 9.6, 5),
  );
  d.raised(union(oval(19, 4.4, 1.9), oval(22, 3.2, 2.1), oval(25, 4.6, 1.8)));
  d.ink(polygon([26.6, 8], [31.6, 10.4], [26.6, 12.4]), oval(25.6, 15, 1.4, 2.2));
  d.ink(sideEye(23, 9, mood, 1.3));
  d.grey(oval(12, 21, 5.4, 3.6));
};

const mouse: Artist = (d, mood) => {
  d.ink(stroke(1.5, [21, 30], [28, 30.5], [30.5, 26], [27.4, 23]));
  sittingBody(d, 6.4);
  d.outline(both(oval(6.6, 8, 6.4)));
  d.grey(both(oval(6.6, 8, 4.4)));
  d.outline(oval(16, 16.4, 9.6, 7.8));
  d.ink(eyes(15, 4.4, mood));
  d.ink(nose(19, 2, 1.6), mouth(20.8, 2.6));
  d.ink(both(union(stroke(1, [2, 18], [8, 18.8]), stroke(1, [3, 22.6], [8.4, 20.8]))));
};

const frog: Artist = (d, mood) => {
  d.outline(both(oval(6, 29, 5.4, 2.6)));
  d.outline(oval(16, 25, 9, 6.6));
  d.outline(oval(16, 15.6, 13.4, 8.6), both(oval(8.6, 7.4, 5)));
  d.ink(both(sideEye(8.8, 7.4, mood, 2)));
  d.ink(smile(16, 15.6, 17, 4.6), both(oval(14.4, 12.8, 0.7)));
  d.grey(oval(16, 26, 4.8, 3.6));
};

const fish: Artist = (d, mood) => {
  d.outline(polygon([20, 16], [31.4, 7], [29, 16], [31.4, 25]));
  d.outline(polygon([9, 9], [15, 2.4], [20, 9]), polygon([11, 23], [15, 29], [18, 22]));
  d.outline(oval(13, 16, 12.4, 9));
  d.ink(within(box(14.6, 0, 2.6, 32), oval(13, 16, 12, 8.6)));
  d.ink(within(box(19.6, 0, 2.6, 32), oval(13, 16, 12, 8.6)));
  d.ink(sideEye(7.4, 13.6, mood, 1.9), stroke(1.3, ...curve(4, 19.4, 3, 1.6, 100, 0)));
};

const bear: Artist = (d, mood) => {
  d.ink(oval(16, 26, 8.6, 6.4), both(oval(11, 30, 4, 2)));
  d.paper(oval(16, 27.4, 4.8, 4));
  d.raised(both(oval(6.6, 5.6, 4.2)));
  d.paper(both(oval(6.6, 5.8, 1.9)));
  d.raised(oval(16, 13, 11.6, 10));
  d.paper(eyes(10.6, 5.2, mood));
  d.paper(oval(16, 17, 5.4, 4.2));
  d.ink(nose(15.2, 2.3, 1.5), stroke(1.1, [16, 16], [16, 18]), mouth(18, 3.2));
};

const owl: Artist = (d, mood) => {
  d.ink(both(union(oval(12, 30.4, 2.6, 1.4))));
  d.ink(oval(16, 17.5, 12, 13), ears([4.6, 11], [4.6, 1], [14, 6]));
  d.paper(both(oval(10.6, 11.6, 5.2)));
  d.ink(both(sideEye(11, 11.8, mood, 2.1)));
  d.paper(polygon([13.6, 14.6], [18.4, 14.6], [16, 19.6]));
  d.paper(oval(16, 25, 6.6, 5.2));
  d.ink(stroke(1.4, [11.6, 23], [13.8, 25], [16, 23], [18.2, 25], [20.4, 23]));
  d.ink(stroke(1.4, [13, 27], [14.6, 28.4], [16, 27], [17.4, 28.4], [19, 27]));
};

const hedgehog: Artist = (d, mood) => {
  d.outline(both(oval(11, 30, 3.4, 1.9)));
  d.ink(spikes(16, 15.5, 17, 15.5, 11.4));
  d.outline(oval(16, 19.6, 9.4, 8.6), both(oval(8, 12.6, 2.8)));
  d.ink(eyes(17.6, 4.2, mood));
  d.ink(nose(21.4, 2.3, 1.8), mouth(23.4, 3));
};

const fox: Artist = (d, mood) => {
  d.ink(oval(26, 25, 4, 7, 28));
  d.paper(oval(28.4, 20.4, 2, 2.4, 28));
  sittingBody(d, 6.6);
  d.raised(polygon([2.6, 13], [4.4, 0.5], [13, 5], [19, 5], [27.6, 0.5], [29.4, 13], [16, 25.6]));
  d.paper(ears([6, 7.4], [6.4, 4], [9.8, 6.2]));
  d.paper(both(polygon([4.6, 13.6], [10.6, 14.6], [15.4, 20], [15.4, 23.4])));
  d.paper(eyes(11.4, 5, mood, 1.4));
  d.ink(nose(23.6, 2.2, 1.8));
};

const lion: Artist = (d, mood) => {
  d.ink(stroke(1.8, [22, 29], [28, 28], [29, 23]), oval(29, 21.6, 2.4, 2.8));
  sittingBody(d);
  d.raised(ringOfDiscs(16, 13.6, 13, 10.6, 9.8, 3.6, -90), oval(16, 13.6, 10.4, 9.8));
  d.paper(oval(16, 14.4, 8.8, 7.8));
  d.ink(eyes(12.8, 3.9, mood, 1.5));
  d.ink(polygon([13.4, 15.4], [18.6, 15.4], [16, 18.4]), mouth(18.8, 3.8));
};

const elephant: Artist = (d, mood) => {
  d.ink(oval(16, 25, 9.6, 6.6), both(box(6.6, 24, 6.4, 7.4, 1.4)));
  d.outline(both(oval(5.8, 11, 5.6, 8.8)));
  d.grey(both(oval(5, 11.4, 3, 5.6)));
  d.outline(oval(16, 10.4, 9, 9.4), stroke(7.4, [16, 14], [16, 25.4], [19.6, 27.4], [23, 26]));
  d.ink(...[17, 20, 23].map((y) => stroke(1, [13.4, y], [15.6, y])));
  d.ink(eyes(10, 5, mood));
};

const giraffe: Artist = (d, mood) => {
  d.outline(box(10.6, 16, 10.8, 18, 1));
  d.ink(oval(13.6, 23, 1.7, 1.9), oval(18.6, 25.6, 1.7, 2), oval(13.6, 29, 1.8, 2));
  d.ink(both(union(stroke(1.8, [12.4, 5], [11.8, 1.6]), oval(11.8, 1.9, 1.8))));
  d.raised(both(oval(4.6, 7, 4, 1.9, 16)));
  d.outline(oval(16, 9, 8.6, 6.6), oval(16, 15.6, 6.6, 4.8));
  d.ink(eyes(8.8, 4.7, mood, 1.5));
  d.ink(both(oval(13.6, 14.8, 0.8, 1)), smile(16, 16.6, 5, 1.4));
};

const monkey: Artist = (d, mood) => {
  d.ink(stroke(2, [22, 29], [28.4, 29], [30, 24], [27, 22.4]));
  d.ink(oval(16, 26, 7.6, 6.4), both(oval(11, 30, 3.6, 2)));
  d.paper(oval(16, 27, 4, 3.6));
  d.outline(both(oval(4.4, 13, 4.2)));
  d.raised(oval(16, 12.6, 11, 10.4));
  d.paper(both(oval(12.2, 11.4, 4.2, 4.8)), oval(16, 17, 7.2, 4.8));
  d.ink(eyes(11.6, 3.7, mood));
  d.ink(both(oval(15, 15.6, 0.7)), smile(16, 17.4, 8, 2.4));
};

const penguin: Artist = (d, mood) => {
  d.ink(both(oval(5, 19, 2.6, 7, 16)));
  d.raised(oval(16, 16.4, 10.4, 14));
  d.paper(both(oval(12.4, 10.6, 3.6, 4.2)), oval(16, 20.6, 7, 8.6));
  d.ink(eyes(10.6, 3.5, mood, 1.5));
  d.raised(polygon([12.8, 13.8], [19.2, 13.8], [16, 18]));
  d.outline(both(oval(11.4, 30, 4, 1.9)));
};

const whale: Artist = (d, mood) => {
  d.ink(stroke(1.6, ...curve(7.6, 5.6, 3, 3.6, 180, 340), [10.6, 9]));
  d.ink(stroke(1.6, [10.6, 9], ...curve(13.6, 5.6, 3, 3.6, 200, 360)));
  d.outline(
    within(oval(12.6, 21, 12.2, 10.4), box(0, 0, 32, 28)),
    stroke(6, [19, 23], [25.4, 20], [27, 13]),
    polygon([27, 14.6], [20, 10], [22, 5.4], [27.4, 9], [31.4, 4.8], [32, 11]),
  );
  d.ink(within(oval(12.6, 21, 11.4, 9.6), box(0, 21.6, 22, 1.6)));
  d.ink(...[6, 11, 16].map((x) => stroke(1.4, [x, 23], [x, 26.6])));
  d.ink(sideEye(6.6, 17, mood, 1.7));
};

const turtle: Artist = (d, mood) => {
  d.outline(oval(8, 27, 3.4, 3.4), oval(20, 27, 3.4, 3.4), polygon([0.5, 26], [4, 21], [6, 25]));
  d.outline(oval(26, 16, 5.8, 5.6), box(20, 18, 7, 6));
  d.outline(within(oval(13, 24, 12.6, 15), box(0, 0, 32, 25)));
  d.ink(within(oval(13, 24, 12, 14), box(0, 22, 32, 1.4)));
  d.ink(polygon([9.6, 13], [16.4, 13], [18.6, 17], [16.4, 20.4], [9.6, 20.4], [7.4, 17]));
  d.ink(stroke(1.3, [16, 13.4], [18, 11]), stroke(1.3, [10, 13.4], [8, 11]));
  d.ink(stroke(1.3, [18.6, 17], [24, 18]), stroke(1.3, [7.4, 17], [2, 18]));
  d.ink(sideEye(27, 14.8, mood, 1.4), smile(29, 18, 3, 1));
};

const bee: Artist = (d, mood) => {
  d.outline(oval(12, 7.6, 4.8, 7, -24), oval(20.6, 7.6, 4.8, 7, 14));
  d.ink(polygon([1, 20], [7, 16.6], [7, 23.4]));
  d.outline(oval(16, 20, 12, 9.4));
  for (const x of [8, 14]) d.ink(within(box(x, 0, 3.2, 32), oval(16, 20, 11.6, 9)));
  d.ink(sideEye(23, 18, mood, 1.7), smile(24.4, 22.6, 4, 1.4));
  d.ink(stroke(1.4, [23, 11.6], [25, 7], [27.6, 6.6]));
};

const butterfly: Artist = (d, mood) => {
  d.outline(both(oval(7.4, 10, 7, 8, -24)));
  d.outline(both(oval(8.4, 23.4, 5.6, 6.4, 24)));
  d.ink(both(oval(7.2, 10, 3, 3.8, -24)), both(oval(8.6, 23.6, 2, 2.6, 24)));
  d.ink(both(stroke(1.4, [15.4, 7], [12.6, 2], [10.6, 1.6])));
  d.outline(oval(16, 19, 3, 10));
  d.outline(oval(16, 9, 4.6, 4.4));
  d.ink(eyes(8.8, 1.9, mood, 1));
  d.ink(box(14, 17, 4, 1.6), box(14, 21, 4, 1.6), box(14.4, 25, 3.2, 1.6));
};

const snail: Artist = (d, mood) => {
  d.outline(
    box(2, 24, 26, 6, 3),
    polygon([20, 26], [22, 14], [30, 14], [29.6, 29]),
    oval(26, 14.6, 4.6, 4.4),
  );
  d.ink(stroke(1.4, [24, 11], [22.6, 5]), stroke(1.4, [28, 11], [29.6, 5]));
  d.ink(oval(22.4, 4.4, 1.6), oval(29.8, 4.4, 1.6));
  d.outline(oval(11.6, 15.6, 10.4, 10.4));
  d.ink(
    stroke(
      1.7,
      ...curve(11.6, 15.6, 6.4, 6.4, 100, 330),
      ...curve(12.6, 15.4, 3.8, 3.8, -30, 180),
      [10.6, 16.6],
    ),
  );
  d.ink(sideEye(27, 14.4, mood, 1.3), smile(28, 17.4, 3, 1));
};

const crab: Artist = (d, mood) => {
  d.ink(both(union(stroke(1.7, [8, 24], [3, 26.6]), stroke(1.7, [9, 26], [5, 30.4]))));
  d.ink(both(stroke(1.7, [12.6, 16], [12.4, 10])));
  d.outline(both(oval(12.2, 9, 3.3)));
  d.ink(both(sideEye(12.4, 9.2, mood, 1.2)));
  d.ink(both(stroke(2.6, [7, 20], [3.4, 16], [4.4, 11])));
  d.raised(both(without(oval(4.8, 6.4, 4.6, 5.6), polygon([4.6, 8], [2.4, 0], [9, 0]))));
  d.outline(oval(16, 21.6, 11.4, 7));
  d.ink(smile(16, 21.6, 7, 2.4), both(oval(9.4, 21, 1.1)));
};

export const FRIENDS = {
  chick,
  cat,
  dog,
  rabbit,
  cow,
  pig,
  sheep,
  horse,
  duck,
  hen,
  mouse,
  frog,
  fish,
  bear,
  owl,
  hedgehog,
  fox,
  lion,
  elephant,
  giraffe,
  monkey,
  penguin,
  whale,
  turtle,
  bee,
  butterfly,
  snail,
  crab,
} as const satisfies Record<string, Artist>;
