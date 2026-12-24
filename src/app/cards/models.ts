import type { PictureName } from '../art/types';
import type { CardLook, CardSize, ColourName } from './types';

export interface PictureCard {
  readonly kind: 'picture';
  readonly picture: PictureName;
  readonly size?: CardSize;
  readonly colour?: ColourName;
  readonly look?: CardLook;
  /** Standing on its head. */
  readonly upsideDown?: boolean;
}

/** The dots of a die: a number a child can see without counting. */
export interface DotsCard {
  readonly kind: 'dots';
  readonly count: number;
}

export interface DigitCard {
  readonly kind: 'digit';
  readonly count: number;
}

export interface GroupCard {
  readonly kind: 'group';
  readonly picture: PictureName;
  readonly count: number;
}

export interface TowerCard {
  readonly kind: 'tower';
  readonly blocks: number;
  readonly look?: 'hole';
}

export interface TrainCard {
  readonly kind: 'train';
  readonly wagons: number;
}

/** One piece of a picture cut into columns and rows. */
export interface PartCard {
  readonly kind: 'part';
  readonly picture: PictureName;
  readonly columns: number;
  readonly rows: number;
  readonly column: number;
  readonly row: number;
  /** Where the piece belongs, drawn faintly, or as an empty place. */
  readonly look?: 'faint' | 'empty';
}
