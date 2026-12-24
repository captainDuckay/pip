import { Injectable, computed, signal } from '@angular/core';
import { LandName } from '../lands/types';
import { WORDS, preferredLanguage } from '../talk/functions';
import { freshKeepsake, readKeepsake, withDone } from './functions';
import { Keepsake } from './models';

const STORAGE_KEY = 'pip';

function browserLanguage() {
  return preferredLanguage(typeof navigator === 'undefined' ? [] : navigator.languages);
}

/** Storage can be blocked, as in a private window. The game then plays without a memory. */
function storage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

/** Keeps the child's levels and the grown-ups' choices on this device, and nowhere else. */
@Injectable({ providedIn: 'root' })
export class Progress {
  readonly #keepsake = signal(readKeepsake(this.#stored(), browserLanguage()));

  readonly keepsake = this.#keepsake.asReadonly();
  readonly words = computed(() => WORDS[this.#keepsake().language]);

  change(choice: Partial<Omit<Keepsake, 'done'>>): void {
    this.#keep({ ...this.#keepsake(), ...choice });
  }

  finish(land: LandName, level: number): void {
    this.#keep(withDone(this.#keepsake(), land, level));
  }

  /** Forgets the levels, and keeps what the grown-ups chose. */
  startOver(): void {
    this.#keep({ ...this.#keepsake(), done: freshKeepsake('en').done });
  }

  #stored(): string | null {
    return storage()?.getItem(STORAGE_KEY) ?? null;
  }

  #keep(keepsake: Keepsake): void {
    this.#keepsake.set(keepsake);
    try {
      storage()?.setItem(STORAGE_KEY, JSON.stringify(keepsake));
    } catch {
      // The device is full: the levels last as long as the page does.
    }
  }
}
