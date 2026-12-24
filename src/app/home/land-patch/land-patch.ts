import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ReliefSurface, ReliefTiles, textBitmap } from '@captainduckay/relief';
import { picture } from '../../art/pictures';
import { drawTally } from '../../art/strips';
import { CARD_SIDES } from '../../cards/constants';
import { CutOut } from '../../cut-out/cut-out';
import { Fit } from '../../fit/fit';
import { Arrangement, Extent } from '../../fit/models';
import { LEVELS_PER_LAND } from '../../lands/constants';
import { Land } from '../../lands/models';
import { Narrator } from '../../narrator/narrator';
import { friendsIn } from '../../progress/functions';
import { Progress } from '../../progress/progress';
import { Tap } from '../../tap/tap';

const COVER_SIDE = CARD_SIDES[3];
const FRIEND_SIDE = CARD_SIDES[1];
/** With room for the friends beside the cover, or with the friends in front of it. */
const LEAST_WIDTHS = [COVER_SIDE + 2 * FRIEND_SIDE - 6, COVER_SIDE + 12];
const GAP = 5;

const inMiddle = (width: number, item: Extent): number => Math.floor((width - item.width) / 2);

/** A land seen from above: its cover, its name, how far the child has come, and who lives there. */
@Component({
  selector: 'button[app-land-patch]',
  imports: [CutOut, Fit, ReliefSurface, ReliefTiles],
  hostDirectives: [{ directive: Tap, outputs: ['appTap'] }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './land-patch.html',
  styleUrls: ['../../plane.css', '../../games/board.css', './land-patch.css'],
  host: { type: 'button', '[attr.aria-label]': '_label()' },
})
export class LandPatch {
  readonly land = input.required<Land>();

  readonly #progress = inject(Progress);
  readonly #words = inject(Narrator).words;

  readonly #done = computed(() => new Set(this.#progress.keepsake().done[this.land().name]));
  readonly #title = computed(() => this.#words().lands[this.land().name].name);

  protected readonly _label = computed(
    () => `${this.#title()}, ${this.#words().labels.progress(this.#done().size, LEVELS_PER_LAND)}`,
  );
  protected readonly _cover = computed(() => picture(this.land().cover, COVER_SIDE));
  protected readonly _name = computed(() => textBitmap(this.#title()));
  protected readonly _tally = computed(() => drawTally(LEVELS_PER_LAND, this.#done()));
  protected readonly _friends = computed(() =>
    friendsIn(this.#progress.keepsake(), this.land()).map((name) => picture(name, FRIEND_SIDE)),
  );

  /** The cover, the name, the tally, and a place for a friend on either side of the cover. */
  protected readonly _layouts = computed((): Arrangement[] => {
    const name = this._name();
    const tally = this._tally();
    const ground = COVER_SIDE - FRIEND_SIDE + 2;
    return LEAST_WIDTHS.map((least) => {
      const width = Math.max(least, name.width, tally.width);
      return {
        width,
        height: COVER_SIDE + GAP + name.height + GAP + tally.height,
        places: [
          { x: inMiddle(width, { width: COVER_SIDE, height: COVER_SIDE }), y: 0 },
          { x: inMiddle(width, name), y: COVER_SIDE + GAP },
          { x: inMiddle(width, tally), y: COVER_SIDE + GAP + name.height + GAP },
          { x: 0, y: ground },
          { x: width - FRIEND_SIDE, y: ground },
        ],
      };
    });
  });
}
