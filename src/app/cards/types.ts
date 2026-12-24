import type { PAINTS } from './constants';
import type {
  DigitCard,
  DotsCard,
  GroupCard,
  PartCard,
  PictureCard,
  TowerCard,
  TrainCard,
} from './models';

export type ColourName = keyof typeof PAINTS;

/** Small, middle or big. */
export type CardSize = 1 | 2 | 3;

/** How a picture is drawn: as itself, filled in as its shadow, or as a hole of its shape. */
export type CardLook = 'shadow' | 'hole';

/** Something to look at, tap or move, told as data. */
export type Card =
  | PictureCard
  | DotsCard
  | DigitCard
  | GroupCard
  | TowerCard
  | TrainCard
  | PartCard;
