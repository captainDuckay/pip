import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ReliefEnvironment, ReliefTiles, measureInTiles } from '@captainduckay/relief';
import { startsInMotion } from '../motion/functions';
import { drawFlakes, hasLanded, throwFlakes } from './functions';

const MS_PER_TICK = 60;
/** Where the flakes hang for people who have asked for less motion. */
const STILL_TICK = 30;

/** Tiles that rain through a plane once. */
@Component({
  selector: 'app-confetti',
  imports: [ReliefTiles],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './confetti.html',
  styleUrl: './confetti.css',
  host: { 'aria-hidden': 'true' },
})
export class Confetti {
  readonly #moves = startsInMotion();
  readonly #tick = signal(this.#moves ? 0 : STILL_TICK);
  readonly #size = measureInTiles(
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement,
    inject(ReliefEnvironment),
  );
  readonly #plane = computed(() => {
    const [width, height] = this.#size();
    return { width, height };
  });
  readonly #flakes = computed(() => throwFlakes(this.#plane(), Math.random));

  protected readonly _sky = computed(() => drawFlakes(this.#flakes(), this.#plane(), this.#tick()));

  constructor() {
    effect((onCleanup) => {
      const flakes = this.#flakes();
      const { height } = this.#plane();
      if (!this.#moves || !flakes.length) return;
      const clock = setInterval(() => {
        this.#tick.update((tick) => tick + 1);
        if (hasLanded(flakes, height, this.#tick())) clearInterval(clock);
      }, MS_PER_TICK);
      onCleanup(() => clearInterval(clock));
    });
  }
}
