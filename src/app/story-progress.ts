import { inject, provideAppInitializer } from '@angular/core';
import { applicationConfig } from '@storybook/angular-vite';
import { LandName } from './lands/types';
import { freshKeepsake } from './progress/functions';
import { Progress } from './progress/progress';

/** A child who has done the first levels of some lands, whatever this browser remembers. */
export const withLevelsDone = (levels: Readonly<Partial<Record<LandName, number>>> = {}) =>
  applicationConfig({
    providers: [
      provideAppInitializer(() => {
        const progress = inject(Progress);
        const { done: _, ...choices } = freshKeepsake('en');
        progress.startOver();
        progress.change(choices);
        for (const [land, count] of Object.entries(levels)) {
          for (let level = 0; level < count; level++) progress.finish(land as LandName, level);
        }
      }),
    ],
  });
