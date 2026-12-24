import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Print } from '../art/models';
import { EGG_CRACKS, SHELL, eggPrint } from '../art/props';
import { CutOut } from '../cut-out/cut-out';
import { Act } from '../cut-out/types';
import { Fit } from '../fit/fit';
import { Extent } from '../fit/models';
import { Narrator } from '../narrator/narrator';
import { Sounds } from '../sound/sounds';
import { Sticker } from '../sticker/sticker';
import { injectWait } from '../timing/wait';

const EGG_TOP = 22;
/** Where the broken edge of the shell hides the feet of whoever is in it. */
const SHELL_EDGE = 50;
const NEST: Extent = { width: 72, height: EGG_TOP + 66 };

const MS_TO_SHAKE = 420;

/** An egg. Tap it a few times, and it shows what was inside. */
@Component({
  selector: 'app-nest',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nest.html',
  styleUrls: ['../games/board.css', './nest.css'],
})
export class Nest {
  readonly inside = input.required<Print>();
  /** The name of what is inside, once it can be seen. */
  readonly label = input.required<string>();
  /** The last crack: the egg is open from here on. */
  readonly hatched = output<void>();
  /** What was inside has been tapped. */
  readonly poked = output<void>();

  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  protected readonly _layouts = [NEST];
  protected readonly _shell = SHELL;
  protected readonly _eggLeft = (NEST.width - SHELL.tiles.width) / 2;
  protected readonly _eggTop = EGG_TOP;

  protected readonly _cracks = signal(0);
  protected readonly _isOpen = signal(false);
  readonly #isShaking = signal(false);

  protected readonly _egg = computed(() => eggPrint(this._cracks()));
  protected readonly _eggLabel = computed(() => this.#labels().egg);
  protected readonly _act = computed((): Act => {
    if (this.#isShaking()) return 'no';
    return this._cracks() ? 'rest' : 'hint';
  });
  protected readonly _insidePlace = computed(() => {
    const { width, height } = this.inside().tiles;
    return {
      x: Math.floor((NEST.width - width) / 2),
      y: EGG_TOP + SHELL_EDGE - height,
    };
  });

  readonly #narrator = inject(Narrator);
  readonly #labels = computed(() => this.#narrator.words().labels);

  protected async _tap(): Promise<void> {
    if (this.#isShaking() || this._isOpen()) return;
    this.#isShaking.set(true);
    this._cracks.update((cracks) => cracks + 1);
    this.#sounds.play('crack');
    await this.#wait(MS_TO_SHAKE);
    this.#isShaking.set(false);
    if (this._cracks() < EGG_CRACKS) return;
    this._isOpen.set(true);
    this.#sounds.play('done');
    this.hatched.emit();
  }
}
