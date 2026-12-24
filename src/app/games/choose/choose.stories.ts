import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { ChooseRound } from '../../rounds/models';
import { PATIENCE, dealt, gameStage } from '../story-stage';
import { Choose } from './choose';

const meta = preview.meta({
  component: Choose,
  decorators: gameStage('green'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const ANIMALS: ChooseRound = {
  kind: 'choose',
  ask: { ask: 'find', card: { kind: 'picture', picture: 'cat' } },
  cards: (['dog', 'cat', 'pig'] as const).map((name) => ({ kind: 'picture', picture: name })),
  right: [1],
};

export const Find = meta.story({
  args: { round: ANIMALS },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'the cat' }));
    await expect(canvas.getByRole('button', { name: 'the cat' })).toBeDisabled();
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** A wrong one says what it is, and leaves the rest to choose from. */
export const WrongOne = meta.story({
  args: { round: ANIMALS },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'the dog' }));
    await expect(canvas.getByRole('button', { name: 'the dog' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'the pig' })).toBeEnabled();
    await expect(args.missed).toHaveBeenCalledOnce();
    await expect(args.solved).not.toHaveBeenCalled();
  },
});

export const Hint = meta.story({ args: { round: ANIMALS, hint: true } });

const RED_ONES = dealt('choose', 'balloons', 3);

export const FindAll = meta.story({
  args: { round: RED_ONES },
  play: async ({ args, canvas, userEvent }) => {
    const right = RED_ONES.right.map((i) => canvas.getAllByRole('button')[i]);
    for (const balloon of right) await userEvent.click(balloon);
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** Tapping what is to be counted counts it aloud. */
export const Counting = meta.story({ args: { round: dealt('choose', 'orchard', 5) } });

export const Pattern = meta.story({ args: { round: dealt('choose', 'river', 6) } });

/** Everything is shown first. Then one is gone. */
export const WhatIsGone = meta.story({
  args: { round: dealt('choose', 'night', 3) },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('img', { name: 'Empty place' }, PATIENCE),
    ).toBeInTheDocument();
  },
});
