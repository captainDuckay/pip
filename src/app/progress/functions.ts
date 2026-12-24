import { FriendName } from '../art/types';
import { LANDS } from '../lands/lands';
import { LAND_NAMES, LEVELS_PER_LAND } from '../lands/constants';
import { rewardOf } from '../lands/functions';
import { Land } from '../lands/models';
import { LandName } from '../lands/types';
import { WORDS } from '../talk/functions';
import { Language } from '../talk/types';
import { NAP_MINUTES } from './constants';
import { Keepsake } from './models';

export const freshKeepsake = (language: Language): Keepsake => ({
  language,
  voice: true,
  sounds: true,
  openAll: false,
  nap: 0,
  done: {},
});

const isLevel = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) >= 0 && (value as number) < LEVELS_PER_LAND;

function readDone(stored: unknown): Keepsake['done'] {
  if (typeof stored !== 'object' || !stored) return {};
  const lands = stored as Record<string, unknown>;
  return Object.fromEntries(
    LAND_NAMES.flatMap((name) => {
      const levels = lands[name];
      return Array.isArray(levels) ? [[name, [...new Set(levels.filter(isLevel))]]] : [];
    }),
  );
}

/** Reads what was kept, and starts afresh with every part of it that makes no sense. */
export function readKeepsake(stored: string | null, language: Language): Keepsake {
  const fresh = freshKeepsake(language);
  let kept: Partial<Record<keyof Keepsake, unknown>>;
  try {
    kept = JSON.parse(stored ?? '{}') ?? {};
  } catch {
    return fresh;
  }
  const flag = (value: unknown, otherwise: boolean): boolean =>
    typeof value === 'boolean' ? value : otherwise;
  return {
    language:
      typeof kept.language === 'string' && Object.hasOwn(WORDS, kept.language)
        ? (kept.language as Language)
        : fresh.language,
    voice: flag(kept.voice, fresh.voice),
    sounds: flag(kept.sounds, fresh.sounds),
    openAll: flag(kept.openAll, fresh.openAll),
    nap: NAP_MINUTES.find((minutes) => minutes === kept.nap) ?? fresh.nap,
    done: readDone(kept.done),
  };
}

export const isDone = ({ done }: Keepsake, land: LandName, level: number): boolean =>
  done[land]?.includes(level) ?? false;

/** A level opens when the one before it is done. */
export const isOpen = (keepsake: Keepsake, land: LandName, level: number): boolean =>
  keepsake.openAll ||
  level === 0 ||
  isDone(keepsake, land, level) ||
  isDone(keepsake, land, level - 1);

/** The first level that is not done, or the last when all are. */
export function upNext(keepsake: Keepsake, land: LandName): number {
  const next = Array.from({ length: LEVELS_PER_LAND }, (_, i) => i).find(
    (level) => !isDone(keepsake, land, level),
  );
  return next ?? LEVELS_PER_LAND - 1;
}

export function withDone(keepsake: Keepsake, land: LandName, level: number): Keepsake {
  const levels = new Set(keepsake.done[land]).add(level);
  return { ...keepsake, done: { ...keepsake.done, [land]: [...levels] } };
}

/** The friends who have moved in to a land. */
export const friendsIn = (keepsake: Keepsake, land: Land): FriendName[] =>
  land.friends.filter((friend) =>
    keepsake.done[land.name]?.some((level) => rewardOf(land, level) === friend),
  );

export const countDone = ({ done }: Keepsake): number =>
  Object.values(done).reduce((sum, levels) => sum + levels.length, 0);

export const LEVEL_COUNT = LANDS.length * LEVELS_PER_LAND;
