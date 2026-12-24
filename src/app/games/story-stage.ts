import { componentWrapperDecorator, moduleMetadata } from '@storybook/angular-vite';
import { ReliefHueName, ReliefSurface } from '@captainduckay/relief';
import { seededRandom } from '../random/functions';
import { landNamed } from '../lands/functions';
import { LandName } from '../lands/types';
import { Round, RoundKind } from '../rounds/types';
import { WORDS } from '../talk/functions';

/** A plane the size of the screen under a story, as a level gives its game. */
export const gameStage = (hue: ReliefHueName) => [
  moduleMetadata({ imports: [ReliefSurface] }),
  componentWrapperDecorator(
    (story) => `
      <rl-surface tone="pale" hue="${hue}" style="--rl-l-top: 0.85; --rl-l-bottom: 0.75; --rl-chroma-scale: 1; box-sizing: border-box; display: grid; height: 100vh; padding: 24px">
        ${story}
      </rl-surface>`,
  ),
];

/** A round as a level deals it, the same every time. */
export function dealt<Kind extends RoundKind>(
  kind: Kind,
  land: LandName,
  level: number,
  { climb = 1, seed = 1 } = {},
): Extract<Round, { kind: Kind }> {
  const { rhymes } = WORDS.en;
  for (const deal of landNamed(land).levels[level].deals) {
    const round = deal({ random: seededRandom(seed), rhymes }, climb);
    if (round.kind === kind) return round as Extract<Round, { kind: Kind }>;
  }
  throw new Error(`Level ${level} of ${land} has no round of the kind ${kind}`);
}

/** Long enough for a game to finish what it says when there is no voice. */
export const PATIENCE = { timeout: 9000 };
