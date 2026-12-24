/** Things start still for people who have asked for less motion. */
export const startsInMotion = (): boolean =>
  typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches;
