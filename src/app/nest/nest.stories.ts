import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { picture } from '../art/pictures';
import { PATIENCE, gameStage } from '../games/story-stage';
import { Nest } from './nest';

const meta = preview.meta({
  component: Nest,
  decorators: gameStage('amber'),
  parameters: { reliefBare: true },
  args: { inside: picture('chick', 48, 'happy'), label: 'Pip', hatched: fn(), poked: fn() },
});

export const Whole = meta.story();

export const Hatched = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await waitFor(async () => {
      const egg = canvas.queryByRole('button', { name: 'Egg' });
      if (egg) await userEvent.click(egg);
      await expect(args.hatched).toHaveBeenCalledOnce();
    }, PATIENCE);
    await userEvent.click(await canvas.findByRole('button', { name: 'Pip' }));
    await expect(args.poked).toHaveBeenCalledOnce();
  },
});
