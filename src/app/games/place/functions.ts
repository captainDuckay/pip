import { Box, Extent, Place } from '../../fit/models';
import { Seat } from '../../rounds/types';

const centreOf = ({ x, y, width, height }: Box): readonly [number, number] => [
  x + width / 2,
  y + height / 2,
];

/** A piece snaps in from this far outside its spot, in tiles. */
const SNAP = 16;

/** The spot a piece is held over, or nearly over. The first one in the list wins a tie. */
export function spotUnder(piece: Box, spots: readonly Box[]): number | null {
  const [x, y] = centreOf(piece);
  let nearest: number | null = null;
  let shortest = Infinity;
  spots.forEach((spot, i) => {
    const [spotX, spotY] = centreOf(spot);
    const isNear =
      Math.abs(x - spotX) <= spot.width / 2 + SNAP && Math.abs(y - spotY) <= spot.height / 2 + SNAP;
    const distance = Math.hypot(x - spotX, y - spotY);
    if (isNear && distance < shortest) [nearest, shortest] = [i, distance];
  });
  return nearest;
}

/** How much of a hat is above the head it sits on. */
const HAT_SHARE = 0.62;

export const headroom = (piece: Extent): number => Math.round(piece.height * HAT_SHARE);

/** Where a piece comes to rest on its spot. */
export function seatOf(seat: Seat, spot: Box, piece: Extent): Place {
  const x = spot.x + Math.floor((spot.width - piece.width) / 2);
  if (seat === 'above') return { x, y: spot.y - headroom(piece) };
  return { x, y: spot.y + Math.floor((spot.height - piece.height) / 2) };
}
