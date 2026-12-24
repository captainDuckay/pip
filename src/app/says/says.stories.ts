import { expect, within } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { gameStage } from '../games/story-stage';
import { Narrator } from '../narrator/narrator';
import { Says } from './says';
import { applicationConfig } from '@storybook/angular-vite';
import { inject, provideAppInitializer } from '@angular/core';

/** Has Pip say something before the story is drawn. */
const saying = (line: string) => [
  applicationConfig({
    providers: [provideAppInitializer(() => void inject(Narrator).prompt(line))],
  }),
  ...gameStage('green'),
];

const meta = preview.meta({
  component: Says,
  parameters: { reliefBare: true },
});

export const Question = meta.story({
  decorators: saying('Where is the cat?'),
  play: async ({ canvas, userEvent }) => {
    const bubble = canvas.getByRole('status');
    await expect(within(bubble).getByText('Where is the cat?')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Say it again' }));
  },
});

export const LongLine = meta.story({
  decorators: saying(
    'The hedgehog is hungry. Give it three strawberries. Then it can sleep until spring.',
  ),
});

export const Silent = meta.story({ decorators: gameStage('green') });
