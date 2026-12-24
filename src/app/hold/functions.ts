import { Bitmap, textBitmap } from '@captainduckay/relief';

const PADDING_X = 8;
const PADDING_Y = 5;

/** A label in a frame that fills up from the left while it is held. */
export function drawHold(label: string, share: number): Bitmap {
  const text = textBitmap(label);
  const width = text.width + 2 * PADDING_X;
  const height = text.height + 2 * PADDING_Y;
  const button = new Bitmap(width, height).frameRound(0, 0, width, height, 4, 1);
  button.blit(text, PADDING_X, PADDING_Y);
  const filled = Math.round((width - 6) * share);
  if (filled) button.fillRound(3, 3, filled, height - 6, 2, 'xor');
  return button;
}
