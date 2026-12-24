import { Ask } from '../rounds/types';
import { DANISH } from './danish';
import { ENGLISH } from './english';
import { Words } from './models';
import { Language, Questions } from './types';

export const WORDS: Readonly<Record<Language, Words>> = { en: ENGLISH, da: DANISH };

/** The first language the child's browser asks for that Pip speaks, English otherwise. */
export function preferredLanguage(wanted: readonly string[]): Language {
  const known = wanted
    .map((tag) => tag.toLowerCase().split('-')[0])
    .find((tag): tag is Language => tag in WORDS);
  return known ?? 'en';
}

export function questionOf(question: Ask, { questions }: Words): string {
  const phrase = questions[question.ask] as Questions[Ask['ask']] as (question: Ask) => string;
  return phrase(question);
}
