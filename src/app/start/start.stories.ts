import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATIENCE } from '../games/story-stage';
import { Start } from './start';

const meta = preview.meta({
  component: Start,
  parameters: { reliefBare: true },
  render: (args) => ({
    props: args,
    template: `<div style="height: 100vh"><app-start (started)="started()" /></div>`,
  }),
  args: { started: fn() },
});

export const Egg = meta.story();

export const PipHatches = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await waitFor(async () => {
      const egg = canvas.queryByRole('button', { name: 'Egg' });
      if (egg) await userEvent.click(egg);
      await expect(args.started).toHaveBeenCalled();
    }, PATIENCE);
  },
});
