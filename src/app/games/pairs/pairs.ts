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
import { isFriend } from '../../art/pictures';
import { CARD_BACK, cardFront } from '../../art/props';
import { pictureCard } from '../../cards/functions';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { grids } from '../../fit/functions';
import { Narrator } from '../../narrator/narrator';
import { PairsRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { extentOf, withItem } from '../functions';

const CARD_GAP = 8;

const MS_TO_COMPARE = 1300;
const MS_TO_ENJOY = 900;

/** Turn over two cards at a time until all are paired. */
@Component({
  selector: 'app-pairs',
  imports: [Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pairs.html',
  styleUrl: '../board.css',
})
export class Pairs implements OnInit {
  readonly round = input.required<PairsRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #turned = signal<readonly number[]>([]);
  readonly #paired = signal<ReadonlySet<number>>(new Set());
  readonly #seen = signal<ReadonlySet<number>>(new Set());

  protected readonly _layouts = computed(() =>
    grids(
      this.round().cards.map(() => extentOf(CARD_BACK)),
      CARD_GAP,
    ),
  );

  protected readonly _cards = computed(() => {
    const words = this.#narrator.words();
    const hinted = this.hint() ? this.#nextHint() : undefined;
    return this.round().cards.map((name, i) => {
      const isPaired = this.#paired().has(i);
      const isUp = isPaired || this.#turned().includes(i);
      return {
        print: isUp ? cardFront(name) : CARD_BACK,
        label: isUp ? words.nouns[name].the : words.labels.hiddenCard,
        act: this.#actOf(isPaired, i === hinted),
        isUp,
      };
    });
  });

  ngOnInit(): void {
    void this.#narrator.ask(this.round().ask);
  }

  protected _turn(i: number): void {
    if (this.#turned().length === 2 || this._cards()[i].isUp) return;
    const { cards } = this.round();
    this.#turned.update((turned) => [...turned, i]);
    this.#sounds.play('tap');
    const [first, second] = this.#turned();
    const words = this.#narrator.words();
    if (second === undefined) {
      this.#see(i);
      void this.#narrator.say(words.name(pictureCard(cards[i])));
      return;
    }
    if (cards[first] === cards[second]) {
      void this.#pair(first, second);
      return;
    }
    void this.#turnBack(second);
  }

  /** Only a pair the child could have known about counts as a miss. */
  async #turnBack(second: number): Promise<void> {
    const { cards } = this.round();
    const [first] = this.#turned();
    const knewBetter = [...this.#seen()].some((i) => i !== first && cards[i] === cards[first]);
    void this.#narrator.say(this.#narrator.words().name(pictureCard(cards[second])));
    this.#see(second);
    if (knewBetter) this.missed.emit();
    await this.#wait(MS_TO_COMPARE);
    this.#sounds.play('slide');
    this.#turned.set([]);
  }

  async #pair(first: number, second: number): Promise<void> {
    const { cards } = this.round();
    const name = cards[first];
    this.#paired.update((paired) => withItem(withItem(paired, first), second));
    this.#turned.set([]);
    const isLast = this.#paired().size === cards.length;
    this.#sounds.play('right');
    await this.#narrator.say(
      isLast ? this.#narrator.praise() : this.#narrator.words().yes(pictureCard(name)),
    );
    if (!isLast) return;
    if (isFriend(name)) this.#sounds.call(name);
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  #see(i: number): void {
    this.#seen.update((seen) => withItem(seen, i));
  }

  #actOf(isPaired: boolean, isHinted: boolean): Act {
    if (isPaired) return 'joy';
    return isHinted ? 'hint' : 'rest';
  }

  /** The card that goes with the one that is up, or any card that is still down. */
  #nextHint(): number | undefined {
    const { cards } = this.round();
    const [up] = this.#turned();
    return cards.findIndex(
      (name, i) => i !== up && !this.#paired().has(i) && (up === undefined || name === cards[up]),
    );
  }
}
