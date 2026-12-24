import { moduleMetadata } from '@storybook/angular-vite';
import preview from '../../../.storybook/preview';
import { ReliefSurface } from '@captainduckay/relief';
import { FIGURE_NAMES, FRIEND_NAMES, THING_NAMES, picture } from '../art/pictures';
import { PAINTS } from '../cards/constants';
import { isMark, pictureCard, printCard } from '../cards/functions';
import { Card, ColourName } from '../cards/types';
import { CutOut } from './cut-out';

const meta = preview.meta({
  component: CutOut,
  decorators: [moduleMetadata({ imports: [ReliefSurface, CutOut] })],
  parameters: { reliefBare: true },
  args: { print: picture('cat') },
});

const album = (items: readonly object[], hue: string) => ({
  props: { items },
  template: `
    <rl-surface tone="pale" hue="${hue}" [pitch]="3" style="--rl-l-top: 0.85; --rl-l-bottom: 0.75; --rl-chroma-scale: 1; min-height: 100vh">
      <div style="display: flex; flex-wrap: wrap; align-items: end; gap: calc(var(--rl-u) * 6); padding: calc(var(--rl-u) * 6)">
        @for (item of items; track $index) {
          <app-cut-out [print]="item.print" [colour]="item.colour" [bare]="item.bare" />
        }
      </div>
    </rl-surface>`,
});

const CARDS: readonly Card[] = [
  ...[1, 2, 3].map((size) => pictureCard('bear', { size: size as 1 | 2 | 3 })),
  pictureCard('duck', { look: 'shadow' }),
  pictureCard('star', { look: 'hole' }),
  pictureCard('car', { upsideDown: true }),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => ({ kind: 'dots' as const, count })),
  ...[0, 3, 8, 10].map((count) => ({ kind: 'digit' as const, count })),
  ...[1, 2, 5, 7].map((count) => ({ kind: 'group' as const, picture: 'apple' as const, count })),
  { kind: 'group', picture: 'duck', count: 9 },
  { kind: 'tower', blocks: 5 },
  { kind: 'train', wagons: 3 },
  { kind: 'part', picture: 'lion', columns: 2, rows: 2, column: 0, row: 0 },
  { kind: 'part', picture: 'lion', columns: 2, rows: 2, column: 1, row: 0, look: 'faint' },
  { kind: 'part', picture: 'lion', columns: 2, rows: 2, column: 1, row: 1, look: 'empty' },
];

export const Friends = meta.story({
  render: () =>
    album(
      FRIEND_NAMES.map((name) => ({ print: picture(name) })),
      'green',
    ),
});

export const Asleep = meta.story({
  render: () =>
    album(
      FRIEND_NAMES.map((name) => ({ print: picture(name, 40, 'asleep') })),
      'indigo',
    ),
});

export const Things = meta.story({
  render: () =>
    album(
      THING_NAMES.map((name) => ({ print: picture(name) })),
      'blue',
    ),
});

export const Figures = meta.story({
  render: () =>
    album(
      FIGURE_NAMES.map((name) => ({ print: picture(name) })),
      'amber',
    ),
});

/** The paper is painted, not the tiles: a red balloon is a plane of red. */
export const Painted = meta.story({
  render: () =>
    album(
      (Object.keys(PAINTS) as ColourName[]).flatMap((colour) =>
        (['balloon', 'car', 'fish'] as const).map((name) => ({ print: picture(name), colour })),
      ),
      'teal',
    ),
});

export const Cards = meta.story({
  render: () =>
    album(
      CARDS.map((card) => ({ print: printCard(card), bare: isMark(card) })),
      'rose',
    ),
});
