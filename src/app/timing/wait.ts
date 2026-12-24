import { DestroyRef, inject } from '@angular/core';

/** Waits so many milliseconds. What comes after never happens once the component is gone. */
export function injectWait(): (ms: number) => Promise<void> {
  const timers = new Set<ReturnType<typeof setTimeout>>();
  inject(DestroyRef).onDestroy(() => timers.forEach(clearTimeout));
  return (ms) =>
    new Promise((resolve) => {
      const timer = setTimeout(() => {
        timers.delete(timer);
        resolve();
      }, ms);
      timers.add(timer);
    });
}
