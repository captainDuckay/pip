import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { landNamed } from '../lands/functions';
import { withLevelsDone } from '../story-progress';
import { HomeMap } from './home';

const meta = preview.meta({
  component: HomeMap,
  parameters: { reliefBare: true },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 100vh">
        <app-home (chosen)="chosen($event)" (grownUps)="grownUps()" />
      </div>`,
  }),
  args: { chosen: fn(), grownUps: fn() },
});

export const Untouched = meta.story({
  decorators: [withLevelsDone()],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Beach, 0 of 12 done' }));
    await expect(args.chosen).toHaveBeenCalledWith(landNamed('beach'));
  },
});

/** Friends who have moved in stand in front of their land. */
export const LivedIn = meta.story({
  decorators: [
    withLevelsDone({ meadow: 12, beach: 8, orchard: 6, night: 12, river: 3, band: 12, snow: 7 }),
  ],
});
