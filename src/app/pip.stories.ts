import { expect, waitFor } from 'storybook/test';
import preview from '../../.storybook/preview';
import { PATIENCE } from './games/story-stage';
import { Pip } from './pip';
import { withLevelsDone } from './story-progress';

/**
 * A learning game for a child of about three: 144 levels in twelve lands,
 * spoken aloud, with nothing to read and nothing to lose.
 */
const meta = preview.meta({
  component: Pip,
  parameters: { reliefBare: true },
  tags: ['!autodocs'],
});

export const Start = meta.story({ decorators: [withLevelsDone()] });

/** From the first egg to the first level. */
export const FirstVisit = meta.story({
  decorators: [withLevelsDone()],
  play: async ({ canvas, userEvent }) => {
    await waitFor(async () => {
      const egg = canvas.queryByRole('button', { name: 'Egg' });
      if (egg) await userEvent.click(egg);
      await expect(canvas.getByRole('button', { name: /^Meadow/ })).toBeInTheDocument();
    }, PATIENCE);
    await userEvent.click(canvas.getByRole('button', { name: /^Meadow/ }));
    await userEvent.click(canvas.getByRole('button', { name: 'Level 1' }));
    await expect(canvas.getByRole('img', { name: '0 of 5 done' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Back' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Home' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('Where shall we go?');
  },
});
