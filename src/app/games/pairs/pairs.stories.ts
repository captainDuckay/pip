import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { PairsRound } from '../../rounds/models';
import { PATIENCE, dealt, gameStage } from '../story-stage';
import { Pairs } from './pairs';

const meta = preview.meta({
  component: Pairs,
  decorators: gameStage('violet'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const TWO_PAIRS: PairsRound = {
  kind: 'pairs',
  ask: { ask: 'pairs' },
  cards: ['cat', 'bear', 'cat', 'bear'],
};

export const FaceDown = meta.story({ args: { round: dealt('pairs', 'night', 11) } });

export const AllPaired = meta.story({
  args: { round: TWO_PAIRS },
  play: async ({ args, canvas, userEvent }) => {
    const cards = canvas.getAllByRole('button');
    for (const i of [0, 2, 1, 3]) await userEvent.click(cards[i]);
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** Two that differ stay up for a moment, and then turn back. */
export const NotAPair = meta.story({
  args: { round: TWO_PAIRS },
  play: async ({ args, canvas, userEvent }) => {
    const cards = canvas.getAllByRole('button');
    await userEvent.click(cards[0]);
    await userEvent.click(cards[1]);
    await expect(cards[1]).toHaveAccessibleName('the bear');
    await waitFor(() => expect(cards[1]).toHaveAccessibleName('Hidden card'), PATIENCE);
    await expect(args.missed).not.toHaveBeenCalled();
  },
});
