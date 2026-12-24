import { expect, fireEvent, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { withLevelsDone } from '../story-progress';
import { Nap } from './nap';

const meta = preview.meta({
  component: Nap,
  decorators: [withLevelsDone()],
  parameters: { reliefBare: true },
  render: (args) => ({
    props: args,
    template: `<div style="height: 100vh"><app-nap (woken)="woken()" /></div>`,
  }),
  args: { woken: fn() },
});

export const Asleep = meta.story();

export const Woken = meta.story({
  play: async ({ args, canvas }) => {
    await fireEvent.pointerDown(canvas.getByRole('button', { name: 'Hold for grown-ups' }));
    await waitFor(() => expect(args.woken).toHaveBeenCalledOnce(), { timeout: 4000 });
  },
});
