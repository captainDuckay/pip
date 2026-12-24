import type { FriendName } from '../art/types';
import type { Tone } from './models';

const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const G5 = 783.99;
const A5 = 880;
const C6 = 1046.5;
const D6 = 1174.66;
const E6 = 1318.51;

/** Notes that sound well in any order. */
export const SCALE = [C5, D5, E5, G5, A5, C6, D6, E6] as const;

/** Sounds of the game itself. Nothing here is a scolding: "no" is as soft as a knock on wood. */
export const CUES = {
  tap: [{ wave: 'sine', from: 520, to: 700, seconds: 0.07, loudness: 0.5 }],
  lift: [{ wave: 'sine', from: 320, to: 520, seconds: 0.09, loudness: 0.5 }],
  no: [
    { wave: 'sine', from: 260, to: 220, seconds: 0.13, loudness: 0.7 },
    { wave: 'sine', from: 210, to: 180, seconds: 0.17, at: 0.14, loudness: 0.7 },
  ],
  right: [
    { wave: 'triangle', from: C5, seconds: 0.35 },
    { wave: 'triangle', from: E5, seconds: 0.35, at: 0.09 },
    { wave: 'triangle', from: G5, seconds: 0.5, at: 0.18 },
  ],
  munch: [
    { wave: 'noise', from: 900, seconds: 0.07, loudness: 1.6 },
    { wave: 'noise', from: 700, seconds: 0.07, at: 0.12, loudness: 1.6 },
  ],
  splash: [{ wave: 'noise', from: 500, to: 1800, seconds: 0.35, loudness: 1.8 }],
  slide: [{ wave: 'noise', from: 400, to: 900, seconds: 0.2, loudness: 1.2 }],
  crack: [
    { wave: 'noise', from: 2600, seconds: 0.05 },
    { wave: 'noise', from: 1800, seconds: 0.07, at: 0.06 },
  ],
  done: [
    { wave: 'triangle', from: C5, seconds: 0.3 },
    { wave: 'triangle', from: E5, seconds: 0.3, at: 0.12 },
    { wave: 'triangle', from: G5, seconds: 0.3, at: 0.24 },
    { wave: 'triangle', from: C6, seconds: 0.9, at: 0.36 },
    { wave: 'triangle', from: E6, seconds: 0.9, at: 0.48, loudness: 0.6 },
  ],
} as const satisfies Record<string, readonly Tone[]>;

/** What a friend sounds like, as far as a synthesizer can tell. */
export const CALLS: Readonly<Partial<Record<FriendName, readonly Tone[]>>> = {
  cow: [{ wave: 'sawtooth', from: 170, to: 120, seconds: 0.95, loudness: 0.45, trembles: 6 }],
  cat: [
    { wave: 'triangle', from: 620, to: 900, seconds: 0.18 },
    { wave: 'triangle', from: 900, to: 480, seconds: 0.4, at: 0.18 },
  ],
  dog: [
    { wave: 'sawtooth', from: 420, to: 190, seconds: 0.13, loudness: 0.55 },
    { wave: 'sawtooth', from: 420, to: 190, seconds: 0.13, at: 0.27, loudness: 0.55 },
  ],
  pig: [
    { wave: 'sawtooth', from: 210, to: 330, seconds: 0.12, loudness: 0.4, trembles: 45 },
    { wave: 'sawtooth', from: 210, to: 330, seconds: 0.12, at: 0.22, loudness: 0.4, trembles: 45 },
  ],
  sheep: [{ wave: 'sawtooth', from: 390, to: 340, seconds: 0.7, loudness: 0.35, trembles: 11 }],
  horse: [{ wave: 'sawtooth', from: 900, to: 380, seconds: 0.85, loudness: 0.35, trembles: 14 }],
  duck: [
    { wave: 'square', from: 330, to: 240, seconds: 0.13, loudness: 0.3, trembles: 38 },
    { wave: 'square', from: 330, to: 240, seconds: 0.13, at: 0.22, loudness: 0.3, trembles: 38 },
  ],
  hen: [
    { wave: 'triangle', from: 560, to: 430, seconds: 0.09 },
    { wave: 'triangle', from: 560, to: 430, seconds: 0.09, at: 0.17 },
    { wave: 'triangle', from: 560, to: 820, seconds: 0.24, at: 0.34 },
  ],
  mouse: [
    { wave: 'sine', from: 2100, to: 2700, seconds: 0.08, loudness: 0.4 },
    { wave: 'sine', from: 2100, to: 2700, seconds: 0.08, at: 0.15, loudness: 0.4 },
  ],
  frog: [
    { wave: 'square', from: 130, to: 190, seconds: 0.17, loudness: 0.35, trembles: 32 },
    { wave: 'square', from: 190, to: 270, seconds: 0.13, at: 0.21, loudness: 0.35, trembles: 32 },
  ],
  owl: [
    { wave: 'sine', from: 390, to: 360, seconds: 0.22 },
    { wave: 'sine', from: 390, to: 330, seconds: 0.5, at: 0.34 },
  ],
  lion: [{ wave: 'sawtooth', from: 130, to: 75, seconds: 0.95, loudness: 0.55, trembles: 26 }],
  bee: [{ wave: 'sawtooth', from: 215, to: 235, seconds: 0.8, loudness: 0.25, trembles: 22 }],
  chick: [
    { wave: 'sine', from: 2300, to: 1700, seconds: 0.08, loudness: 0.45 },
    { wave: 'sine', from: 2300, to: 1700, seconds: 0.08, at: 0.16, loudness: 0.45 },
  ],
};

/** Joke voices and robots that come with an operating system, in with the real ones. */
export const JOKE_VOICES =
  /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|pipe organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;

export const FINE_VOICES = /enhanced|premium|natural|neural|siri/i;
