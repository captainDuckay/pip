import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { withLevelsDone } from '../story-progress';
import { GrownUps } from './grown-ups';

const meta = preview.meta({
  component: GrownUps,
  decorators: [withLevelsDone({ meadow: 12, beach: 4 })],
  args: { open: true },
});

export const Choices = meta.story();

export const InDanish = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('radio', { name: 'Dansk' }));
    await expect(await canvas.findByRole('switch', { name: 'Stemme' })).toBeInTheDocument();
  },
});

/** Every choice of a nap is in full view, also on a phone. */
export const OnAPhone = meta.story({
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas, userEvent }) => {
    const longest = await canvas.findByRole('radio', { name: 'After 30 minutes' });
    await userEvent.click(longest);
    await expect(longest).toBeChecked();
  },
});

/** Starting over asks first. */
export const StartingOver = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Start over' }));
    await expect(canvas.getByRole('group', { name: 'Forget every level?' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
    await expect(canvas.getByText('0 of 144 done')).toBeInTheDocument();
  },
});
