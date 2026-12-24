import { expect, fireEvent, fn, waitFor } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Hold } from './hold';

const meta = preview.meta({
  component: Hold,
  render: (args) => ({
    props: args,
    template: `<button app-hold [label]="label" [explanation]="explanation" (held)="held()"></button>`,
  }),
  args: { label: 'Grown-ups', explanation: 'Hold for grown-ups', held: fn() },
});

export const Held = meta.story({
  play: async ({ args, canvas }) => {
    await fireEvent.pointerDown(canvas.getByRole('button'));
    await waitFor(() => expect(args.held).toHaveBeenCalledOnce(), { timeout: 4000 });
  },
});

export const LetGoTooSoon = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.held).not.toHaveBeenCalled();
  },
});
