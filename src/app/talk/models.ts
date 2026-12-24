import type { FriendName, PictureName } from '../art/types';
import type { Card, ColourName } from '../cards/types';
import type { LandName } from '../lands/types';
import type { Pair, TraitName } from '../rounds/types';
import type { Questions } from './types';

/** The forms of a word a sentence needs: "a cat", "the cat", "cats", "cat". */
export interface Noun {
  readonly one: string;
  readonly the: string;
  readonly many: string;
  readonly bare: string;
}

/** Everything Pip says to the child, in one language. */
export interface Words {
  /** For the browser's voices and the page's `lang`. */
  readonly locale: string;
  readonly nouns: Readonly<Record<PictureName, Noun>>;
  readonly numbers: readonly string[];
  readonly calls: Readonly<Partial<Record<FriendName, string>>>;
  readonly rhymes: readonly Pair[];
  readonly questions: Questions;
  /** The name of a card as it is pointed at: "the red car", "three". */
  name(card: Card): string;
  colour(colour: ColourName): string;
  readonly praise: readonly string[];
  thatIs(card: Card): string;
  yes(card: Card): string;
  readonly hello: string;
  readonly tapTheEgg: string;
  readonly chooseALand: string;
  readonly chooseALevel: string;
  readonly look: string;
  readonly yourTurn: string;
  readonly tryAgain: string;
  readonly notHere: string;
  readonly wellDone: string;
  hiding(friend: FriendName): string;
  foundYou(friend: FriendName): string;
  isGone(picture: PictureName): string;
  enough(count: number): string;
  stillHungry(friend: FriendName): string;
  thankYou(friend: FriendName): string;
  mixed(one: ColourName, other: ColourName, made: ColourName): string;
  painted(picture: PictureName, colour: ColourName): string;
  movedIn(friend: PictureName): string;
  grew(picture: PictureName): string;
  readonly labels: Labels;
  readonly lands: Readonly<Record<LandName, LandWords>>;
}

export interface LandWords {
  readonly name: string;
  /** What it trains, for the grown-ups. */
  readonly trains: string;
}

/** What buttons and parts of the game are called, for screen readers and the grown-ups' page. */
export interface Labels {
  readonly home: string;
  readonly back: string;
  readonly again: string;
  readonly next: string;
  readonly done: string;
  readonly egg: string;
  readonly bucket: string;
  readonly hiddenCard: string;
  readonly step: string;
  readonly gap: string;
  place(card: Card): string;
  pot(colour: ColourName): string;
  level(number: number): string;
  levelDone(number: number): string;
  levelLocked(number: number): string;
  progress(done: number, total: number): string;
  readonly grownUps: string;
  readonly hold: string;
  readonly language: string;
  readonly voice: string;
  readonly noVoice: string;
  readonly sounds: string;
  readonly openAll: string;
  readonly nap: string;
  readonly napOff: string;
  napAfter(minutes: number): string;
  readonly forget: string;
  readonly forgetSure: string;
  readonly keep: string;
  readonly close: string;
  readonly about: string;
  readonly sleeping: string;
  readonly wake: string;
}

export type TraitQuestions = Readonly<Record<TraitName, string>>;
