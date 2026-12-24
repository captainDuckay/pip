import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  output,
  untracked,
} from '@angular/core';
import { ReliefSurface } from '@captainduckay/relief';
import { Hold } from '../hold/hold';
import { LANDS } from '../lands/lands';
import { Land } from '../lands/models';
import { Narrator } from '../narrator/narrator';
import { Says } from '../says/says';
import { LandPatch } from './land-patch/land-patch';

/** All lands side by side. Every one of them is open from the start. */
@Component({
  selector: 'app-home',
  imports: [Hold, LandPatch, ReliefSurface, Says],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrls: ['../plane.css', '../screen.css', './home.css'],
})
export class HomeMap {
  readonly chosen = output<Land>();
  readonly grownUps = output<void>();

  readonly #narrator = inject(Narrator);

  protected readonly _lands = LANDS;
  protected readonly _labels = computed(() => this.#narrator.words().labels);

  constructor() {
    // Again when a grown-up has chosen another language.
    effect(() => {
      const line = this.#narrator.words().chooseALand;
      untracked(() => void this.#narrator.prompt(line));
    });
  }
}
