import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { GrownUps } from './grown-ups/grown-ups';
import { Hatch } from './hatch/hatch';
import { HomeMap } from './home/home';
import { LandMap } from './land/land';
import { LEVELS_PER_LAND } from './lands/constants';
import { Land } from './lands/models';
import { LevelPlay } from './level/level';
import { Nap } from './nap/nap';
import { Narrator } from './narrator/narrator';
import { Progress } from './progress/progress';
import { Sounds } from './sound/sounds';
import { Start } from './start/start';
import { Screen } from './types';

const MS_PER_MINUTE = 60_000;

/**
 * Pip: a learning game for a child of about three, who cannot read yet and
 * cannot lose. Twelve lands teach one thing each, in twelve levels.
 */
@Component({
  selector: 'app-pip',
  imports: [GrownUps, Hatch, HomeMap, LandMap, LevelPlay, Nap, Start],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pip.html',
  styleUrl: './pip.css',
  host: {
    '[attr.lang]': '_locale()',
    '(pointerdown)': '_touch()',
    '(pointerup)': '_touch()',
    '(keydown)': '_touch()',
    '(contextmenu)': '$event.preventDefault()',
  },
})
export class Pip {
  readonly #narrator = inject(Narrator);
  readonly #progress = inject(Progress);
  readonly #sounds = inject(Sounds);

  protected readonly _screen = signal<Screen>({ name: 'start' });
  protected readonly _isAskingGrownUps = signal(false);
  protected readonly _locale = computed(() => this.#narrator.words().locale);
  #awakeSince = Date.now();

  protected _touch(): void {
    this.#sounds.unlock();
  }

  protected _goHome(): void {
    this._screen.set(this.#isSleepy() ? { name: 'nap' } : { name: 'home' });
  }

  protected _visit(land: Land): void {
    this._screen.set(this.#isSleepy() ? { name: 'nap' } : { name: 'land', land });
  }

  protected _play(land: Land, level: number): void {
    this._screen.set(this.#isSleepy() ? { name: 'nap' } : { name: 'level', land, level });
  }

  protected _finish(land: Land, level: number): void {
    this.#progress.finish(land.name, level);
    this._screen.set({ name: 'hatch', land, level });
  }

  protected _playNext(land: Land, level: number): void {
    if (level + 1 < LEVELS_PER_LAND) this._play(land, level + 1);
    else this._visit(land);
  }

  protected _wake(): void {
    this.#awakeSince = Date.now();
    this._goHome();
  }

  #isSleepy(): boolean {
    const { nap } = this.#progress.keepsake();
    return nap > 0 && Date.now() - this.#awakeSince >= nap * MS_PER_MINUTE;
  }
}
