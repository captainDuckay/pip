import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  output,
} from '@angular/core';
import { ReliefSurface, ReliefText } from '@captainduckay/relief';
import { picture } from '../art/pictures';
import { CutOut } from '../cut-out/cut-out';
import { Fit } from '../fit/fit';
import { Hold } from '../hold/hold';
import { Narrator } from '../narrator/narrator';

const PIP = picture('chick', 48, 'asleep');

/** Pip is asleep, so the game is over for now. A grown-up can wake Pip. */
@Component({
  selector: 'app-nap',
  imports: [CutOut, Fit, Hold, ReliefSurface, ReliefText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nap.html',
  styleUrls: ['../plane.css', '../screen.css', '../games/board.css', './nap.css'],
})
export class Nap implements OnInit {
  readonly woken = output<void>();

  readonly #narrator = inject(Narrator);

  protected readonly _pip = PIP;
  protected readonly _layouts = [{ width: PIP.tiles.width + 24, height: PIP.tiles.height + 16 }];
  protected readonly _labels = computed(() => this.#narrator.words().labels);

  ngOnInit(): void {
    void this.#narrator.prompt(this._labels().sleeping);
  }
}
