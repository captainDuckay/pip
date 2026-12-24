import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ReliefIconButton, ReliefSurface } from '@captainduckay/relief';
import { isFriend, picture } from '../art/pictures';
import { GO } from '../art/props';
import { Confetti } from '../confetti/confetti';
import { LEVELS_PER_LAND } from '../lands/constants';
import { rewardOf } from '../lands/functions';
import { Land } from '../lands/models';
import { Narrator } from '../narrator/narrator';
import { Nest } from '../nest/nest';
import { Says } from '../says/says';
import { Sounds } from '../sound/sounds';
import { Sticker } from '../sticker/sticker';

const REWARD_SIDE = 48;

/** The end of a level: its egg hatches, and what was in it moves in to the land. */
@Component({
  selector: 'app-hatch',
  imports: [Confetti, Nest, ReliefIconButton, ReliefSurface, Says, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hatch.html',
  styleUrls: ['../plane.css', '../screen.css', './hatch.css'],
})
export class Hatch implements OnInit {
  readonly land = input.required<Land>();
  readonly number = input.required<number>();
  /** On to the next level. */
  readonly next = output<void>();
  readonly left = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #reward = computed(() => rewardOf(this.land(), this.number()));

  protected readonly _go = GO;
  protected readonly _isHatched = signal(false);
  protected readonly _labels = computed(() => this.#narrator.words().labels);
  protected readonly _inside = computed(() => picture(this.#reward(), REWARD_SIDE, 'happy'));
  protected readonly _name = computed(() => this.#narrator.words().nouns[this.#reward()].the);
  protected readonly _hasNext = computed(() => this.number() < LEVELS_PER_LAND - 1);

  ngOnInit(): void {
    void this.#narrator.prompt(this.#narrator.words().wellDone);
  }

  protected async _hatch(): Promise<void> {
    const reward = this.#reward();
    const words = this.#narrator.words();
    this._isHatched.set(true);
    await this.#narrator.prompt(isFriend(reward) ? words.movedIn(reward) : words.grew(reward));
    this._poke();
  }

  protected _poke(): void {
    const reward = this.#reward();
    if (!isFriend(reward) || !this.#sounds.call(reward)) this.#sounds.play('tap');
  }
}
