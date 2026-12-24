import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ReliefText } from '@captainduckay/relief';
import { picture } from '../art/pictures';
import { Act } from '../cut-out/types';
import { Narrator } from '../narrator/narrator';
import { Sounds } from '../sound/sounds';
import { Sticker } from '../sticker/sticker';
import { injectWait } from '../timing/wait';

const PIP = picture('chick', 34);
const MS_TO_HOP = 920;

/** Pip and what Pip says. Tapping Pip says it again. */
@Component({
  selector: 'app-says',
  imports: [ReliefText, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './says.html',
  styleUrl: './says.css',
})
export class Says {
  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  protected readonly _pip = PIP;
  protected readonly _act = signal<Act>('rest');
  protected readonly _line = this.#narrator.line;
  protected readonly _label = computed(() => this.#narrator.words().labels.again);

  protected async _again(): Promise<void> {
    if (this._act() !== 'rest') return;
    this._act.set('joy');
    this.#sounds.call('chick');
    await this.#wait(MS_TO_HOP / 2);
    void this.#narrator.repeat();
    await this.#wait(MS_TO_HOP / 2);
    this._act.set('rest');
  }
}
