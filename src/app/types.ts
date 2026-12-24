import type { Land } from './lands/models';

/** Where in the game the child is. */
export type Screen =
  | { readonly name: 'start' | 'home' | 'nap' }
  | { readonly name: 'land'; readonly land: Land }
  | { readonly name: 'level' | 'hatch'; readonly land: Land; readonly level: number };
