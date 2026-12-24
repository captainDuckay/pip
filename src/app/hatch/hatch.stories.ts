import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { PATIENCE } from '../games/story-stage';
import { landNamed } from '../lands/functions';
import { Hatch } from './hatch';

const meta = preview.meta({
  component: Hatch,
  parameters: { reliefBare: true },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 100vh">
        <app-hatch [land]="land" [number]="number" (next)="next()" (left)="left()" />
      </div>`,
  }),
  args: { land: landNamed('meadow'), number: 5, next: fn(), left: fn() },
});

export const Egg = meta.story();

export const FriendMovesIn = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await waitFor(async () => {
      const egg = canvas.queryByRole('button', { name: 'Egg' });
      if (egg) await userEvent.click(egg);
      await expect(canvas.getByRole('button', { name: 'the sheep' })).toBeInTheDocument();
    }, PATIENCE);
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }));
    await expect(args.next).toHaveBeenCalledOnce();
  },
});
