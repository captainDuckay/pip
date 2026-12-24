import preview from '../../../.storybook/preview';
import { gameStage } from '../games/story-stage';
import { Confetti } from './confetti';

const meta = preview.meta({
  component: Confetti,
  decorators: gameStage('rose'),
  parameters: { reliefBare: true },
});

export const Falling = meta.story();
