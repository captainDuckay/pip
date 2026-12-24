import { FINE_VOICES, JOKE_VOICES } from './constants';
import { BrowserVoice } from './models';

const languageOf = (tag: string): string => tag.toLowerCase().split(/[-_]/)[0];

/** How well a voice suits a small child. Voices on the device also work without a network. */
function rank(voice: BrowserVoice): number {
  return (
    (JOKE_VOICES.test(voice.name) ? 0 : 8) +
    (voice.localService ? 4 : 0) +
    (FINE_VOICES.test(voice.name) ? 2 : 0) +
    (voice.default ? 1 : 0)
  );
}

/** The best voice that speaks a language, if the browser has one. */
export function bestVoice<Voice extends BrowserVoice>(
  voices: readonly Voice[],
  locale: string,
): Voice | undefined {
  const fluent = voices.filter(({ lang }) => languageOf(lang) === languageOf(locale));
  return fluent.sort((one, other) => rank(other) - rank(one))[0];
}

const PAUSE_MS = 500;
const MS_PER_LETTER = 45;
const LONGEST_MS = 2600;

/** Roughly how long a grown-up needs to read a line aloud, when the browser cannot. */
export const readingTime = (text: string): number =>
  Math.min(LONGEST_MS, PAUSE_MS + text.length * MS_PER_LETTER);
