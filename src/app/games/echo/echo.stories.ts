import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { EchoRound } from '../../rounds/models';
import { PATIENCE, dealt, gameStage } from '../story-stage';
import { Echo } from './echo';

const meta = preview.meta({
  component: Echo,
  decorators: gameStage('rose'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const TWO_NOTES: EchoRound = {
  kind: 'echo',
  ask: { ask: 'echo' },
  singers: ['bear', 'cow'],
  tune: [1, 0],
};

export const Band = meta.story({ args: { round: dealt('echo', 'band', 11) } });

export const PlayedBack = meta.story({
  args: { round: TWO_NOTES },
  play: async ({ args, canvas, userEvent }) => {
    const progress = canvas.getByRole('img');
    const cow = canvas.getByRole('button', { name: 'the cow' });
    await waitFor(async () => {
      await userEvent.click(cow);
      await expect(progress).toHaveAccessibleName('1 of 2 done');
    }, PATIENCE);
    await userEvent.click(canvas.getByRole('button', { name: 'the bear' }));
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});
