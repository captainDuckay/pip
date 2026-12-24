import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { MixRound } from '../../rounds/models';
import { PATIENCE, gameStage } from '../story-stage';
import { Mix } from './mix';

const meta = preview.meta({
  component: Mix,
  decorators: gameStage('blue'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const GREEN_FROG: MixRound = {
  kind: 'mix',
  ask: { ask: 'paint', picture: 'frog', colour: 'green' },
  picture: 'frog',
  goal: 'green',
  pots: ['blue', 'red', 'yellow'],
};

export const Pots = meta.story({ args: { round: GREEN_FROG } });

export const Mixed = meta.story({
  args: { round: GREEN_FROG },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Blue paint' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Yellow paint' }));
    await expect(canvas.getByRole('img', { name: 'the green frog' })).toBeInTheDocument();
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** A purple frog is no mistake to be sorry about. It washes off. */
export const WrongPaint = meta.story({
  args: { round: GREEN_FROG },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Blue paint' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Red paint' }));
    await expect(canvas.getByRole('img', { name: 'the purple frog' })).toBeInTheDocument();
    await expect(args.missed).toHaveBeenCalledOnce();
    await expect(
      await canvas.findByRole('img', { name: 'the frog' }, PATIENCE),
    ).toBeInTheDocument();
  },
});
