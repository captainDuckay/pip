import type { LandName } from '../lands/types';
import type { Language } from '../talk/types';

/** What the game remembers on this device. */
export interface Keepsake {
  readonly language: Language;
  readonly voice: boolean;
  readonly sounds: boolean;
  /** Lets a grown-up choose any level. */
  readonly openAll: boolean;
  /** Minutes of play before Pip gets sleepy. 0 is never. */
  readonly nap: number;
  /** The levels that are done, for each land. */
  readonly done: Readonly<Partial<Record<LandName, readonly number[]>>>;
}
