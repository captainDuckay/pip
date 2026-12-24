import type { Wave } from './types';

/** One sound: a pitch that stays or glides, for a while. */
export interface Tone {
  readonly wave: Wave;
  /** In hertz. For noise, where its colour lies. */
  readonly from: number;
  readonly to?: number;
  readonly seconds: number;
  /** Seconds before it starts. */
  readonly at?: number;
  /** Next to the loudest sound of the game. */
  readonly loudness?: number;
  /** A tremble of the pitch, so many times a second. */
  readonly trembles?: number;
}

/** What the game needs to know of a voice in the browser. */
export type BrowserVoice = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default'>;
