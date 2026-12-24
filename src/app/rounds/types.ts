import type { Random } from '../random/types';
import type { FigureName, FriendName, PictureName, Point } from '../art/types';
import type { Card, ColourName } from '../cards/types';
import type { TRAITS } from './constants';
import type {
  ChooseRound,
  Dealer,
  EchoRound,
  FeedRound,
  HideRound,
  MixRound,
  PairsRound,
  PlaceRound,
  TraceRound,
} from './models';
import type { TRACE_PATHS } from './paths';

export type Round =
  | ChooseRound
  | PlaceRound
  | FeedRound
  | PairsRound
  | HideRound
  | MixRound
  | EchoRound
  | TraceRound;

export type RoundKind = Round['kind'];

/** Where a piece ends up: in its place, on top of it, or gone inside it. */
export type Seat = 'inside' | 'above' | 'swallowed';

export type TraitName = keyof typeof TRAITS;

/** A path to follow, drawn in one stroke or several. */
export type Strokes = readonly (readonly Point[])[];

export type TracePathName = keyof typeof TRACE_PATHS;

export type Contrast =
  | 'biggest'
  | 'smallest'
  | 'middle'
  | 'tallest'
  | 'lowest'
  | 'longest'
  | 'shortest';

/** What a round asks of the child, before it is put into words. */
export type Ask =
  | { readonly ask: 'find'; readonly card: Card }
  | { readonly ask: 'findBoth'; readonly cards: readonly [Card, Card] }
  | { readonly ask: 'findAll'; readonly picture: PictureName; readonly colour: ColourName }
  | { readonly ask: 'trait'; readonly trait: TraitName }
  | { readonly ask: 'says'; readonly friend: FriendName }
  | { readonly ask: 'contrast'; readonly contrast: Contrast }
  | { readonly ask: 'howMany'; readonly picture: PictureName }
  | { readonly ask: 'most' | 'fewest'; readonly picture: PictureName }
  | { readonly ask: 'number'; readonly count: number }
  | { readonly ask: 'next' | 'missing' | 'odd' | 'pairs' | 'echo' }
  | { readonly ask: 'gone'; readonly friends: boolean }
  | { readonly ask: 'goesWith'; readonly picture: PictureName }
  | { readonly ask: 'rhymes'; readonly picture: PictureName }
  | { readonly ask: 'shapes' | 'shadows' | 'hats' | 'order' | 'sort' }
  | { readonly ask: 'puzzle'; readonly picture: PictureName }
  | {
      readonly ask: 'feed';
      readonly friend: FriendName;
      readonly food: PictureName;
      readonly count: number;
    }
  | { readonly ask: 'hide'; readonly friend: FriendName }
  | { readonly ask: 'paint'; readonly picture: PictureName; readonly colour: ColourName }
  | { readonly ask: 'walk' }
  | { readonly ask: 'write'; readonly sign: string }
  | { readonly ask: 'draw'; readonly figure: FigureName };

/** Makes a round. `climb` runs from 0, the gentlest the level has, to 1, the hardest. */
export type Deal = (dealer: Dealer, climb: number) => Round;

export type Pair = readonly [PictureName, PictureName];

/** From the gentlest round of a level to its hardest. */
export type Climb = readonly [from: number, to: number];

export type { Random };
