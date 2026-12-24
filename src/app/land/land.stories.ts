import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { landNamed } from '../lands/functions';
import { withLevelsDone } from '../story-progress';
import { LandMap } from './land';

const meta = preview.meta({
  component: LandMap,
  parameters: { reliefBare: true },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 100vh">
        <app-land [land]="land" (chosen)="chosen($event)" (left)="left()" />
      </div>`,
  }),
  args: { chosen: fn(), left: fn() },
});

export const Untouched = meta.story({
  args: { land: landNamed('meadow') },
  decorators: [withLevelsDone()],
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Level 2, not open yet' }));
    await expect(args.chosen).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Level 1' }));
    await expect(args.chosen).toHaveBeenCalledWith(0);
  },
});

export const Halfway = meta.story({
  args: { land: landNamed('beach') },
  decorators: [withLevelsDone({ beach: 7 })],
});

export const AllHatched = meta.story({
  args: { land: landNamed('night') },
  decorators: [withLevelsDone({ night: 12 })],
});
