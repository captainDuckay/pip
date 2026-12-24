import { Injectable, inject, signal } from '@angular/core';
import { Progress } from '../progress/progress';
import { Ask } from '../rounds/types';
import { Voice } from '../sound/voice';
import { questionOf } from '../talk/functions';

/** What Pip says: aloud, and in the bubble for whoever sits beside the child. */
@Injectable({ providedIn: 'root' })
export class Narrator {
  readonly #voice = inject(Voice);
  readonly #line = signal('');
  #question = '';
  #praised = -1;

  readonly words = inject(Progress).words;
  readonly line = this.#line.asReadonly();

  /** Resolves when the line has been read, or something else is said. */
  say(line: string): Promise<void> {
    this.#line.set(line);
    return this.#voice.say(line);
  }

  /** Says a line that {@link repeat} comes back to. */
  prompt(line: string): Promise<void> {
    this.#question = line;
    return this.say(line);
  }

  ask(question: Ask): Promise<void> {
    return this.prompt(questionOf(question, this.words()));
  }

  /** A few warm words, never the same twice in a row. */
  praise(): string {
    const { praise } = this.words();
    this.#praised = (this.#praised + 1) % praise.length;
    return praise[this.#praised];
  }

  repeat(): Promise<void> {
    return this.say(this.#question);
  }

  hush(): void {
    this.#voice.hush();
  }
}
