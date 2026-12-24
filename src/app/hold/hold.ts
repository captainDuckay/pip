import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ReliefTiles } from '@captainduckay/relief';
import { drawHold } from './functions';

const STEPS = 16;
const HOLD_MS = 1600;

/** A button for grown-ups: it only works when it is held down, which a small child does not think of. */
@Component({
  selector: 'button[app-hold]',
  imports: [ReliefTiles],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hold.html',
  styleUrl: './hold.css',
  host: {
    type: 'button',
    '[attr.aria-label]': 'explanation()',
    '(pointerdown)': '_press()',
    '(pointerup)': '_release()',
    '(pointercancel)': '_release()',
    '(pointerleave)': '_release()',
    '(keydown.enter)': '_press()',
    '(keydown.space)': '_press()',
    '(keyup)': '_release()',
    '(blur)': '_release()',
  },
})
export class Hold {
  readonly label = input.required<string>();
  /** The accessible name: that it has to be held. Also shown when it is let go of too soon. */
  readonly explanation = input.required<string>();
  readonly held = output<void>();

  readonly #step = signal(0);
  readonly #isPuzzling = signal(false);
  #clock?: ReturnType<typeof setInterval>;

  protected readonly _bitmap = computed(() =>
    drawHold(this.#isPuzzling() ? this.explanation() : this.label(), this.#step() / STEPS),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.#clock));
  }

  protected _press(): void {
    if (this.#clock !== undefined) return;
    this.#clock = setInterval(() => {
      this.#step.update((step) => step + 1);
      if (this.#step() < STEPS) return;
      this.#isPuzzling.set(false);
      this.#stop();
      this.held.emit();
    }, HOLD_MS / STEPS);
  }

  protected _release(): void {
    if (this.#clock === undefined) return;
    this.#isPuzzling.set(true);
    this.#stop();
  }

  #stop(): void {
    clearInterval(this.#clock);
    this.#clock = undefined;
    this.#step.set(0);
  }
}
