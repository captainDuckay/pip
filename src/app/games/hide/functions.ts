/** Where each bucket stands after the buckets at two places have changed places. */
export const swapped = (
  places: readonly number[],
  [one, other]: readonly [number, number],
): readonly number[] =>
  places.map((place) => {
    if (place === one) return other;
    return place === other ? one : place;
  });
