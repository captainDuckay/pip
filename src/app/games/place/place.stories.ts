import { expect, fireEvent, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { PlaceRound } from '../../rounds/models';
import { PATIENCE, dealt, gameStage } from '../story-stage';
import { PlacePieces } from './place';

const meta = preview.meta({
  component: PlacePieces,
  decorators: gameStage('amber'),
  parameters: { reliefBare: true },
  args: { solved: fn(), missed: fn() },
});

const TWO_SHAPES: PlaceRound = {
  kind: 'place',
  ask: { ask: 'shapes' },
  seat: 'inside',
  spots: (['circle', 'star'] as const).map((name, i) => ({
    card: { kind: 'picture', picture: name, look: 'hole' },
    takes: i,
  })),
  pieces: (['star', 'circle'] as const).map((name, i) => ({
    card: { kind: 'picture', picture: name },
    goes: 1 - i,
  })),
};

/** Moves a piece as a finger does. */
async function drag(piece: HTMLElement, to: HTMLElement): Promise<void> {
  const from = piece.getBoundingClientRect();
  const target = to.getBoundingClientRect();
  const at = (box: DOMRect) => ({
    clientX: box.x + box.width / 2,
    clientY: box.y + box.height / 2,
    pointerId: 1,
    button: 0,
    bubbles: true,
  });
  await fireEvent.pointerDown(piece, at(from));
  await fireEvent.pointerMove(piece, at(target));
  await fireEvent.pointerUp(piece, at(target));
}

export const Shapes = meta.story({
  args: { round: TWO_SHAPES },
  play: async ({ args, canvas }) => {
    const pieceOf = (name: string) => canvas.getByRole('button', { name });
    await drag(pieceOf('the star'), pieceOf('Place for the star'));
    await waitFor(() => expect(pieceOf('the star')).toBeDisabled());
    await drag(pieceOf('the circle'), pieceOf('Place for the circle'));
    await waitFor(() => expect(args.solved).toHaveBeenCalledOnce(), PATIENCE);
  },
});

/** A piece in the wrong place goes back to where it was. */
export const WrongPlace = meta.story({
  args: { round: TWO_SHAPES },
  play: async ({ args, canvas }) => {
    const star = canvas.getByRole('button', { name: 'the star' });
    await drag(star, canvas.getByRole('button', { name: 'Place for the circle' }));
    await expect(args.missed).toHaveBeenCalledOnce();
    await expect(star).toBeEnabled();
  },
});

/** Tap a piece, then its place: for the keyboard, and for hands that cannot drag yet. */
export const ByTapping = meta.story({
  args: { round: TWO_SHAPES },
  play: async ({ canvas, userEvent }) => {
    const star = canvas.getByRole('button', { name: 'the star' });
    star.focus();
    await userEvent.keyboard('{Enter}');
    await expect(star).toHaveAttribute('aria-pressed', 'true');
    canvas.getByRole('button', { name: 'Place for the star' }).focus();
    await userEvent.keyboard('{Enter}');
    await expect(star).toBeDisabled();
  },
});

export const Hint = meta.story({ args: { round: TWO_SHAPES, hint: true } });

export const Shadows = meta.story({ args: { round: dealt('place', 'beach', 10) } });

export const Hats = meta.story({ args: { round: dealt('place', 'wood', 7) } });

export const Stairs = meta.story({ args: { round: dealt('place', 'wood', 9) } });

export const Puzzle = meta.story({ args: { round: dealt('place', 'workshop', 5) } });

export const HardPuzzle = meta.story({ args: { round: dealt('place', 'workshop', 11) } });

export const Tidy = meta.story({ args: { round: dealt('place', 'home', 11) } });

export const TidyByColour = meta.story({ args: { round: dealt('place', 'balloons', 7) } });
