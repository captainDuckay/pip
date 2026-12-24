import { expect, fireEvent, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { TracePathName } from '../../rounds/types';
import { TraceRound } from '../../rounds/models';
import { PATIENCE, gameStage } from '../story-stage';
import { Trace } from './trace';

const meta = preview.meta({
  component: Trace,
  decorators: gameStage('blue'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const roundAlong = (path: TracePathName, ask: TraceRound['ask']): TraceRound => ({
  kind: 'trace',
  ask,
  path,
  reach: 14,
});

const ROAD = roundAlong('across', { ask: 'walk' });

export const Followed = meta.story({
  args: { round: ROAD },
  play: async ({ args, canvas }) => {
    const pip = canvas.getByRole('button').getBoundingClientRect();
    const road = canvas.getByRole('img');
    const { right } = road.getBoundingClientRect();
    const at = (clientX: number) => ({ clientX, clientY: pip.bottom, pointerId: 1, bubbles: true });
    await fireEvent.pointerDown(road, at(pip.x + pip.width / 2));
    for (let x = pip.right; x < right; x += 20) await fireEvent.pointerMove(road, at(x));
    await fireEvent.pointerUp(road, at(right));
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** The keyboard takes Pip along step by step. */
export const StepByStep = meta.story({
  args: { round: ROAD },
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Take a step' }).focus();
    await userEvent.keyboard('{Enter}{Enter}{Enter}');
    await expect(canvas.getByRole('img', { name: '2 of 8 done' })).toBeInTheDocument();
  },
});

export const Loop = meta.story({ args: { round: roundAlong('loop', { ask: 'walk' }) } });

export const Spiral = meta.story({ args: { round: roundAlong('spiral', { ask: 'walk' }) } });

export const Heart = meta.story({
  args: { round: roundAlong('heart', { ask: 'draw', figure: 'heart' }) },
});

export const Digit = meta.story({ args: { round: roundAlong('3', { ask: 'write', sign: '3' }) } });

/** Written in three strokes: Pip hops to where the next one begins. */
export const Letter = meta.story({ args: { round: roundAlong('A', { ask: 'write', sign: 'A' }) } });
