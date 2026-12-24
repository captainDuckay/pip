import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { Progress } from '../progress/progress';
import { bestVoice, readingTime } from './functions';

/** A little slower and higher than the browser's own way of speaking. */
const RATE = 0.9;
const PITCH = 1.15;

/** Some browsers never say that they have finished, so a line is also given a time limit. */
const PATIENCE_MS = 1500;
const MS_PER_SPOKEN_LETTER = 95;

/** Reads lines aloud with the browser's own voices. Nothing is recorded or sent by the game. */
@Injectable({ providedIn: 'root' })
export class Voice {
  readonly #progress = inject(Progress);
  readonly #document = inject(DOCUMENT);
  readonly #speech = typeof speechSynthesis === 'undefined' ? undefined : speechSynthesis;
  readonly #voices = signal(this.#speech?.getVoices() ?? []);
  readonly #voice = computed(() => bestVoice(this.#voices(), this.#progress.words().locale));

  /** Whether the browser has a voice for the language of the game. */
  readonly available = computed(() => !!this.#voice());

  /** Held on to because Chrome forgets to end an utterance that is garbage collected. */
  #utterance?: SpeechSynthesisUtterance;

  constructor() {
    this.#speech?.addEventListener('voiceschanged', () =>
      this.#voices.set(this.#speech?.getVoices() ?? []),
    );
    this.#document.addEventListener('visibilitychange', () => {
      if (this.#document.hidden) this.hush();
    });
  }

  /** Reads a line aloud, and resolves when it is done or something else is said. */
  say(text: string): Promise<void> {
    this.hush();
    const voice = this.#voice();
    if (!voice || !this.#speech || !this.#progress.keepsake().voice) {
      return new Promise((resolve) => setTimeout(resolve, readingTime(text)));
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = RATE;
    utterance.pitch = PITCH;
    this.#utterance = utterance;
    const done = new Promise<void>((resolve) => {
      utterance.onend = utterance.onerror = () => resolve();
      setTimeout(resolve, PATIENCE_MS + text.length * MS_PER_SPOKEN_LETTER);
    });
    this.#speech.speak(utterance);
    return done;
  }

  hush(): void {
    if (!this.#utterance) return;
    this.#utterance = undefined;
    this.#speech?.cancel();
  }
}
