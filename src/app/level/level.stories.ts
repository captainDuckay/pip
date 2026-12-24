import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { seededRandom } from '../random/functions';
import { PATIENCE } from '../games/story-stage';
import { landNamed } from '../lands/functions';
import { LevelPlay } from './level';

const meta = preview.meta({
  component: LevelPlay,
  parameters: { reliefBare: true },
  render: (args) => ({
    props: args,
    template: `
      <div style="height: 100vh">
        <app-level [land]="land" [number]="number" [random]="random" (finished)="finished()" (left)="left()" />
      </div>`,
  }),
  args: { finished: fn(), left: fn() },
});

export const FirstLevel = meta.story({
  args: { land: landNamed('meadow'), number: 0, random: seededRandom(2) },
  play: async ({ canvas, userEvent }) => {
    const { textContent: question } = canvas.getByRole('status');
    const wanted = /the \w+/.exec(question ?? '')?.[0] ?? '';
    await userEvent.click(canvas.getByRole('button', { name: wanted }));
    await waitFor(
      () => expect(canvas.getByRole('img', { name: '1 of 5 done' })).toBeInTheDocument(),
      PATIENCE,
    );
  },
});

export const Night = meta.story({
  args: { land: landNamed('night'), number: 5, random: seededRandom(3) },
});

export const Leaving = meta.story({
  args: { land: landNamed('beach'), number: 3, random: seededRandom(4) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Back' }));
    await expect(args.left).toHaveBeenCalledOnce();
  },
});
