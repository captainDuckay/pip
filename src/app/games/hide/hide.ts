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
import { picture } from '../../art/pictures';
import { BUCKET } from '../../art/props';
import { CARD_SIDES } from '../../cards/constants';
import { CutOut } from '../../cut-out/cut-out';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { grid } from '../../fit/functions';
import { Narrator } from '../../narrator/narrator';
import { HideRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { extentOf, withItem } from '../functions';
import { swapped } from './functions';

const BUCKET_GAP = 14;
const LIFT = 34;
/** How far apart, up and down, two buckets pass each other. */
const PASSING = 7;
const FRIEND_SIDE = CARD_SIDES[2];

const MS_TO_SEE = 700;
const MS_TO_COVER = 600;
const MS_TO_SWAP = 850;
const MS_TO_ENJOY = 700;

/** A friend hides under a bucket, the buckets change places, and the child remembers which. */
@Component({
  selector: 'app-hide',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hide.html',
  styleUrls: ['../board.css', './hide.css'],
})
export class Hide implements OnInit {
  readonly round = input.required<HideRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #phase = signal<'showing' | 'moving' | 'asking' | 'over'>('showing');
  /** Which place each bucket stands at. */
  readonly #places = signal<readonly number[]>([]);
  readonly #passing = signal<readonly number[]>([]);
  readonly #lifted = signal<ReadonlySet<number>>(new Set());

  protected readonly _layouts = computed(() => {
    const { width, height } = extentOf(BUCKET);
    const spaces = Array.from({ length: this.round().buckets }, () => ({
      width,
      height: height + LIFT,
    }));
    return [grid(spaces, spaces.length, BUCKET_GAP)];
  });

  protected readonly _friend = computed(() => {
    const { friend } = this.round();
    const isOver = this.#phase() === 'over';
    return {
      print: picture(friend, FRIEND_SIDE, isOver ? 'happy' : 'awake'),
      label: this.#narrator.words().nouns[friend].the,
      act: (isOver ? 'joy' : 'rest') as Act,
      isSeen: this.#phase() === 'showing' || isOver,
    };
  });

  protected readonly _buckets = computed(() => {
    const { under, buckets } = this.round();
    return Array.from({ length: buckets }, (_, i) => {
      const isLifted = this.#lifted().has(i);
      return {
        print: BUCKET,
        isLifted,
        label: this.#narrator.words().labels.bucket,
        act: (this.hint() && i === under && this.#phase() === 'asking' ? 'hint' : 'rest') as Act,
        isOut: this.#phase() !== 'asking' || isLifted,
      };
    });
  });

  async ngOnInit(): Promise<void> {
    const { buckets, under, swaps, friend, ask } = this.round();
    this.#places.set(Array.from({ length: buckets }, (_, i) => i));
    this.#lifted.set(new Set([under]));
    const words = this.#narrator.words();
    await this.#narrator.prompt(words.hiding(friend));
    this.#sounds.call(friend);
    await this.#wait(MS_TO_SEE);
    this.#lifted.set(new Set());
    this.#sounds.play('slide');
    await this.#wait(MS_TO_COVER);
    this.#phase.set('moving');
    for (const swap of swaps) await this.#swap(swap);
    this.#phase.set('asking');
    void this.#narrator.ask(ask);
  }

  protected _bucketPlace(places: readonly { x: number; y: number }[], i: number) {
    const { x, y } = places[this.#places()[i]];
    const [behind, before] = this.#passing();
    const offset = i === behind ? -PASSING : i === before ? PASSING : 0;
    return { x, y: y + (this.#lifted().has(i) ? 0 : LIFT) + offset };
  }

  protected _friendPlace(places: readonly { x: number; y: number }[]) {
    const { x, y } = places[this.#places()[this.round().under]];
    const inset = (BUCKET.tiles.width - FRIEND_SIDE) / 2;
    return { x: x + inset, y: y + LIFT + BUCKET.tiles.height - FRIEND_SIDE };
  }

  protected async _look(i: number): Promise<void> {
    if (this.#phase() !== 'asking' || this.#lifted().has(i)) return;
    const { under, friend } = this.round();
    const words = this.#narrator.words();
    this.#lifted.update((lifted) => withItem(lifted, i));
    if (i !== under) {
      this.#sounds.play('no');
      this.missed.emit();
      void this.#narrator.say(words.notHere);
      return;
    }
    this.#phase.set('over');
    this.#sounds.play('right');
    await this.#narrator.say(words.foundYou(friend));
    this.#sounds.call(friend);
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  async #swap(swap: readonly [number, number]): Promise<void> {
    this.#sounds.play('slide');
    this.#passing.set(swap.map((place) => this.#places().indexOf(place)));
    this.#places.update((places) => swapped(places, swap));
    await this.#wait(MS_TO_SWAP / 2);
    this.#passing.set([]);
    await this.#wait(MS_TO_SWAP / 2);
  }
}
