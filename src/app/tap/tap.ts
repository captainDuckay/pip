import { Directive, output } from '@angular/core';

/** How far a finger may slide and still have tapped. */
const SLIDE_PX = 60;

/**
 * A tap by a small child: the finger slides, or another one is already on the
 * screen, and either makes the browser drop the click. The keyboard and
 * assistive technology still click.
 */
@Directive({
  selector: '[appTap]',
  host: {
    '(pointerdown)': '_press($event)',
    '(pointerup)': '_release($event)',
    '(pointercancel)': '_forget($event)',
    '(click)': '_click($event)',
  },
})
export class Tap {
  readonly tapped = output<void>({ alias: 'appTap' });

  readonly #fingers = new Map<number, PointerEvent>();

  protected _press(event: PointerEvent): void {
    if (event.button === 0) this.#fingers.set(event.pointerId, event);
  }

  protected _release(event: PointerEvent): void {
    const from = this.#fingers.get(event.pointerId);
    this._forget(event);
    if (!from) return;
    const slid = Math.hypot(event.clientX - from.clientX, event.clientY - from.clientY);
    if (slid <= SLIDE_PX) this.tapped.emit();
  }

  protected _forget(event: PointerEvent): void {
    this.#fingers.delete(event.pointerId);
  }

  protected _click(event: MouseEvent): void {
    const isPointer = event.detail > 0;
    if (!isPointer) this.tapped.emit();
  }
}
