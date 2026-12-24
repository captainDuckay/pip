import type { Ask } from '../rounds/types';

export type Language = 'en' | 'da';

type AskOf<Kind, Question = Ask> = Question extends { readonly ask: infer Kinds }
  ? Kind extends Kinds
    ? Question
    : never
  : never;

/** One sentence for every kind of question. */
export type Questions = {
  readonly [Kind in Ask['ask']]: (question: AskOf<Kind>) => string;
};
