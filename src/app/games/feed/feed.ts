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
import { TICK } from '../../art/props';
import { CARD_SIDES } from '../../cards/constants';
import { printCard } from '../../cards/functions';
import { Act } from '../../cut-out/types';
import { CutOut } from '../../cut-out/cut-out';
import { Fit } from '../../fit/fit';
import { beside, grid, grids, stacked, together } from '../../fit/functions';
import { Arrangement } from '../../fit/models';
import { Narrator } from '../../narrator/narrator';
import { FeedRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { extentOf } from '../functions';

const FRIEND_SIDE = 60;
const FOOD_SIDE = CARD_SIDES[1];
const FOOD_GAP = 8;
const PLATE_COLUMNS = 5;
const PLATE_GAP = 4;
const NEAR = 8;
const APART = 20;

const MS_TO_ENJOY = 700;

/** Give a friend as many as it asks for. */
@Component({
  selector: 'app-feed',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './feed.html',
  styleUrl: '../board.css',
})
export class Feed implements OnInit {
  readonly round = input.required<FeedRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  protected readonly _tick = TICK;
  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  /** The pieces of food on the plate, in the order they were given. */
  readonly #given = signal<readonly number[]>([]);
  readonly #refused = signal<number | null>(null);
  readonly #phase = signal<'giving' | 'eating' | 'over'>('giving');
  readonly #reaction = signal<Act>('rest');

  protected readonly _labels = computed(() => this.#narrator.words().labels);

  /** How many it wants: things to match one by one at first, and later a figure. */
  readonly #wish = computed(() => {
    const { food, count, guided } = this.round();
    return printCard(guided ? { kind: 'group', picture: food, count } : { kind: 'digit', count });
  });

  protected readonly _layouts = computed((): Arrangement[] => {
    const { count, offered } = this.round();
    const food = { width: FOOD_SIDE, height: FOOD_SIDE };
    const friend = grid([{ width: FRIEND_SIDE, height: FRIEND_SIDE }], 1, 0);
    const wish = grid([extentOf(this.#wish())], 1, 0);
    const plate = grid(Array(count).fill(food), PLATE_COLUMNS, PLATE_GAP);
    const table = stacked(beside(friend, wish, NEAR), plate, NEAR);
    const offers = grids(Array(offered).fill(food), FOOD_GAP);
    const tick = grid([extentOf(TICK)], 1, 0);
    return together([table], this.round().guided ? offers : together(offers, [tick], NEAR), APART);
  });

  protected readonly _friend = computed(() => {
    const { friend } = this.round();
    return {
      print: picture(friend, FRIEND_SIDE, this.#phase() === 'giving' ? 'awake' : 'happy'),
      label: this.#narrator.words().nouns[friend].the,
      act: this.#reaction(),
    };
  });

  protected readonly _wish = computed(() => {
    const { food, count, guided } = this.round();
    const words = this.#narrator.words();
    return {
      print: this.#wish(),
      label: words.name(
        guided ? { kind: 'group', picture: food, count } : { kind: 'digit', count },
      ),
    };
  });

  protected readonly _foods = computed(() => {
    const { food, offered, count } = this.round();
    const given = this.#given();
    const isFull = given.length === count;
    const next = Array.from({ length: offered }, (_, i) => i).find((i) => !given.includes(i));
    return Array.from({ length: offered }, (_, i) => ({
      print: picture(food, FOOD_SIDE),
      label: this.#narrator.words().nouns[food].one,
      isGiven: given.includes(i),
      isEaten: given.includes(i) && this.#phase() === 'over',
      act: this.#foodAct(i, this.hint() && !isFull && i === next),
    }));
  });

  protected readonly _tickAct = computed((): Act =>
    this.hint() && this.#given().length === this.round().count ? 'hint' : 'rest',
  );

  protected readonly _canFinish = computed(
    () => !this.round().guided && this.#phase() === 'giving' && this.#given().length > 0,
  );

  ngOnInit(): void {
    void this.#narrator.ask(this.round().ask);
  }

  /** Food moves from the table to the plate, in the order it is given. */
  protected _foodPlace({ places }: Arrangement, i: number) {
    const PLATE_START = 2;
    const onPlate = this.#given().indexOf(i);
    return onPlate < 0
      ? places[PLATE_START + this.round().count + i]
      : places[PLATE_START + onPlate];
  }

  protected _tickPlace = ({ places }: Arrangement) => places[places.length - 1];

  protected _give(i: number): void {
    const { count, guided } = this.round();
    if (this.#phase() !== 'giving' || this.#given().includes(i)) return;
    const words = this.#narrator.words();
    if (this.#given().length === count) {
      this.#refused.set(i);
      this.#sounds.play('no');
      void this.#narrator.say(words.enough(count));
      this.missed.emit();
      return;
    }
    this.#refused.set(null);
    this.#reaction.set('rest');
    this.#given.update((given) => [...given, i]);
    const total = this.#given().length;
    this.#sounds.note(total - 1);
    const counted = this.#narrator.say(words.numbers[total]);
    if (guided && total === count) void this.#eat(counted);
  }

  protected _finish(): void {
    if (!this._canFinish()) return;
    if (this.#given().length === this.round().count) {
      void this.#eat(Promise.resolve());
      return;
    }
    this.#reaction.set('no');
    this.#sounds.play('no');
    void this.#narrator.say(this.#narrator.words().stillHungry(this.round().friend));
    this.missed.emit();
  }

  async #eat(counted: Promise<void>): Promise<void> {
    this.#phase.set('eating');
    await counted;
    await this.#wait(MS_TO_ENJOY / 2);
    this.#phase.set('over');
    this.#reaction.set('joy');
    this.#sounds.play('munch');
    await this.#narrator.say(this.#narrator.words().thankYou(this.round().friend));
    this.#sounds.call(this.round().friend);
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  #foodAct(i: number, isHinted: boolean): Act {
    if (this.#refused() === i) return 'no';
    return isHinted ? 'hint' : 'rest';
  }
}
