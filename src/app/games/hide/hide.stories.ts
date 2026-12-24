import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { HideRound } from '../../rounds/models';
import { PATIENCE, gameStage } from '../story-stage';
import { Hide } from './hide';

const meta = preview.meta({
  component: Hide,
  decorators: gameStage('indigo'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const MOUSE: HideRound = {
  kind: 'hide',
  ask: { ask: 'hide', friend: 'mouse' },
  friend: 'mouse',
  buckets: 3,
  under: 0,
  swaps: [[0, 2]],
};

export const Hiding = meta.story({
  args: { round: MOUSE },
  play: async ({ canvas }) => {
    for (const bucket of canvas.getAllByRole('button')) await expect(bucket).toBeDisabled();
  },
});

export const Found = meta.story({
  args: { round: MOUSE },
  play: async ({ args, canvas, userEvent }) => {
    const buckets = canvas.getAllByRole('button', { name: 'Bucket' });
    await waitFor(() => expect(buckets[0]).toBeEnabled(), PATIENCE);
    await userEvent.click(buckets[1]);
    await expect(args.missed).toHaveBeenCalledOnce();
    await userEvent.click(buckets[0]);
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});
