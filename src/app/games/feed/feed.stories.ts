import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { FeedRound } from '../../rounds/models';
import { PATIENCE, dealt, gameStage } from '../story-stage';
import { Feed } from './feed';

const meta = preview.meta({
  component: Feed,
  decorators: gameStage('olive'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const TWO_APPLES: FeedRound = {
  kind: 'feed',
  ask: { ask: 'feed', friend: 'bear', food: 'apple', count: 2 },
  friend: 'bear',
  food: 'apple',
  count: 2,
  offered: 4,
  guided: true,
};

export const Guided = meta.story({
  args: { round: TWO_APPLES },
  play: async ({ args, canvas, userEvent }) => {
    const apples = canvas.getAllByRole('button', { name: 'an apple' });
    await userEvent.click(apples[0]);
    await userEvent.click(apples[2]);
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** Without help the child decides when it is enough. Too few, and the friend asks for more. */
export const ChildDecides = meta.story({
  args: { round: { ...TWO_APPLES, guided: false } },
  play: async ({ args, canvas, userEvent }) => {
    const apples = canvas.getAllByRole('button', { name: 'an apple' });
    await userEvent.click(apples[0]);
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await expect(args.missed).toHaveBeenCalledOnce();
    await userEvent.click(apples[1]);
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }));
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

export const TooMany = meta.story({
  args: { round: { ...TWO_APPLES, guided: false } },
  play: async ({ args, canvas, userEvent }) => {
    const apples = canvas.getAllByRole('button', { name: 'an apple' });
    for (const apple of apples.slice(0, 3)) await userEvent.click(apple);
    await expect(args.missed).toHaveBeenCalledOnce();
    await expect(apples[2]).toBeEnabled();
  },
});

export const ManyWanted = meta.story({ args: { round: dealt('feed', 'orchard', 9) } });
