import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { ReliefIconButton, ReliefSurface, ReliefTiles } from '@captainduckay/relief';
import { isFriend, picture } from '../art/pictures';
import { Fit } from '../fit/fit';
import { LEVELS_PER_LAND } from '../lands/constants';
import { rewardOf } from '../lands/functions';
import { Land } from '../lands/models';
import { Narrator } from '../narrator/narrator';
import { isDone, isOpen, upNext } from '../progress/functions';
import { Progress } from '../progress/progress';
import { Says } from '../says/says';
import { Sounds } from '../sound/sounds';
import { Sticker } from '../sticker/sticker';
import { drawPath, eggOfLevel, pathOfStones } from './functions';

const COLUMNS = [6, 4, 3, 2];

/** The levels of a land as eggs along a path. Those that are done have hatched. */
@Component({
  selector: 'app-land',
  imports: [Fit, ReliefIconButton, ReliefSurface, ReliefTiles, Says, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './land.html',
  styleUrls: ['../plane.css', '../screen.css', '../games/board.css', './land.css'],
})
export class LandMap implements OnInit {
  readonly land = input.required<Land>();
  readonly chosen = output<number>();
  readonly left = output<void>();

  readonly #progress = inject(Progress);
  readonly #sounds = inject(Sounds);
  readonly #narrator = inject(Narrator);

  protected readonly _labels = computed(() => this.#narrator.words().labels);
  protected readonly _layouts = COLUMNS.map((columns) => {
    const layout = pathOfStones(LEVELS_PER_LAND, columns);
    return { ...layout, path: drawPath(layout) };
  });

  protected readonly _stones = computed(() => {
    const land = this.land();
    const keepsake = this.#progress.keepsake();
    const labels = this._labels();
    const next = upNext(keepsake, land.name);
    return land.levels.map((_, level) => {
      const number = level + 1;
      if (isDone(keepsake, land.name, level)) {
        const reward = rewardOf(land, level);
        return {
          print: picture(reward, 40, 'happy'),
          label: labels.levelDone(number),
          act: 'rest' as const,
          isLocked: false,
        };
      }
      const isLocked = !isOpen(keepsake, land.name, level);
      return {
        print: eggOfLevel(number, !isLocked),
        label: isLocked ? labels.levelLocked(number) : labels.level(number),
        act: level === next ? ('hint' as const) : ('rest' as const),
        isLocked,
      };
    });
  });

  ngOnInit(): void {
    void this.#narrator.prompt(this.#narrator.words().chooseALevel);
  }

  protected _choose(level: number): void {
    if (this._stones()[level].isLocked) {
      this.#sounds.play('no');
      return;
    }
    const reward = rewardOf(this.land(), level);
    const isHatched = isDone(this.#progress.keepsake(), this.land().name, level);
    if (isHatched && isFriend(reward)) this.#sounds.call(reward);
    else this.#sounds.play('tap');
    this.chosen.emit(level);
  }
}
