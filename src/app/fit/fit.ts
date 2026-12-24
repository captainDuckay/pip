import {
  DestroyRef,
  Directive,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { ReliefEnvironment } from '@captainduckay/relief';
import { bestFit } from './functions';
import { Extent } from './models';

/** Tiles larger than this stop looking like a picture. */
const LARGEST_PITCH = 9;

/** Gives a box the largest tiles that let one of its layouts fit, and says which one. */
@Directive({
  selector: '[appFit]',
  exportAs: 'appFit',
  host: { class: 'rl-plane', '[style.--rl-pitch]': '_fitted().pitch' },
})
export class Fit<Layout extends Extent> {
  readonly layouts = input.required<readonly Layout[]>({ alias: 'appFit' });
  readonly largest = input(LARGEST_PITCH);

  readonly #env = inject(ReliefEnvironment);
  readonly #box = signal<Extent>(
    { width: 0, height: 0 },
    {
      equal: (one, other) => one.width === other.width && one.height === other.height,
    },
  );

  protected readonly _fitted = computed(() =>
    bestFit(this.layouts(), this.#box(), this.#env.devicePixelRatio(), this.largest()),
  );

  /** The layout to use. */
  readonly layout = computed(() => this.layouts()[this._fitted().index]);

  constructor() {
    this.#measure(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement);
    const pitch = computed(() => this._fitted().pitch);
    effect(() => {
      pitch();
      this.#env.invalidate();
    });
  }

  #measure(host: HTMLElement): void {
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([{ contentRect }]) =>
      this.#box.set({ width: contentRect.width, height: contentRect.height }),
    );
    observer.observe(host);
    inject(DestroyRef).onDestroy(() => observer.disconnect());
  }
}
