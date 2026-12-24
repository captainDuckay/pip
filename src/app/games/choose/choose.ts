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
import { gapPrint } from '../../art/props';
import { CARD_SIDES } from '../../cards/constants';
import { colourOf, faded, printCard } from '../../cards/functions';
import { Card } from '../../cards/types';
import { CutOut } from '../../cut-out/cut-out';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { grids, together } from '../../fit/functions';
import { Narrator } from '../../narrator/narrator';
import { ChooseRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { cardExtent, withItem } from '../functions';

const CARD_GAP = 12;
const SCENE_GAP = 7;
const SCENE_ROWS = 2;
const APART = 20;

const MS_TO_LOOK = 1400;
const MS_TO_LOOK_AT_EACH = 700;
const MS_HIDDEN = 700;
const MS_TO_ENJOY = 700;

const GAP = gapPrint(CARD_SIDES[2]);

/** Tap the right one. Wrong ones say what they are and step out of the game. */
@Component({
  selector: 'app-choose',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './choose.html',
  styleUrl: '../board.css',
})
export class Choose implements OnInit {
  readonly round = input.required<ChooseRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  protected readonly _gap = GAP;
  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #phase = signal<'before' | 'hidden' | 'asking' | 'over'>('asking');
  readonly #found = signal<ReadonlySet<number>>(new Set());
  readonly #wrong = signal<ReadonlySet<number>>(new Set());
  readonly #counted = signal<ReadonlySet<number>>(new Set());

  protected readonly _asking = computed(
    () => this.#phase() === 'asking' || this.#phase() === 'over',
  );

  readonly #sceneCards = computed((): readonly (Card | null)[] => {
    const { scene = [], before } = this.round();
    return before && !this._asking() ? before : scene;
  });

  protected readonly _layouts = computed(() => {
    const { cards, scene, before } = this.round();
    const options = grids(cards.map(cardExtent), CARD_GAP);
    const shown = before ?? scene;
    if (!shown) return options;
    const things = shown.map((card) =>
      card ? cardExtent(card) : { width: GAP.tiles.width, height: GAP.tiles.height },
    );
    return together(grids(things, SCENE_GAP, SCENE_ROWS), options, APART);
  });

  protected readonly _scene = computed(() =>
    this.#sceneCards().map((card, i) => {
      const shown = card ?? this.#answer();
      return {
        print: shown && printCard(shown),
        colour: shown ? colourOf(shown) : undefined,
        label: shown ? this.#narrator.words().name(shown) : this.#narrator.words().labels.gap,
        act: (this.#counted().has(i) ? 'joy' : 'rest') as Act,
      };
    }),
  );

  protected readonly _options = computed(() => {
    const { cards, right } = this.round();
    return cards.map((card, i) => {
      const found = this.#found().has(i);
      const wrong = this.#wrong().has(i);
      const print = printCard(card, found ? 'happy' : 'awake');
      return {
        print: wrong ? faded(print) : print,
        colour: wrong ? undefined : colourOf(card),
        label: this.#narrator.words().name(card),
        act: this.#actOf(found, wrong, right.includes(i)),
        out: wrong || found,
      };
    });
  });

  /** Fills the gap once it has been found. */
  readonly #answer = computed(() => {
    const { cards, right } = this.round();
    if (this.#phase() !== 'over') return null;
    const card = cards[right[0]];
    return card.kind === 'picture' ? { ...card, size: card.size ?? 2 } : card;
  });

  async ngOnInit(): Promise<void> {
    const { ask, before } = this.round();
    if (before) await this.#showBefore(before.length);
    this.#phase.set('asking');
    void this.#narrator.ask(ask);
  }

  protected _look(i: number): void {
    const card = this.#sceneCards()[i];
    if (!card || this.#phase() !== 'asking') return;
    const words = this.#narrator.words();
    if (this.round().ask.ask !== 'howMany') {
      void this.#narrator.say(words.name(card));
      return;
    }
    if (this.#counted().size === this.#sceneCards().length) this.#counted.set(new Set());
    if (this.#counted().has(i)) return;
    this.#counted.update((counted) => withItem(counted, i));
    this.#sounds.note(this.#counted().size - 1);
    void this.#narrator.say(words.numbers[this.#counted().size]);
  }

  protected _choose(i: number): void {
    if (this.#phase() !== 'asking' || this.#wrong().has(i) || this.#found().has(i)) return;
    const { cards, right } = this.round();
    if (!right.includes(i)) {
      this.#wrong.update((wrong) => withItem(wrong, i));
      this.#sounds.play('no');
      void this.#narrator.say(this.#narrator.words().thatIs(cards[i]));
      this.missed.emit();
      return;
    }
    this.#found.update((found) => withItem(found, i));
    if (this.#found().size === right.length) {
      void this.#finish(cards[i]);
      return;
    }
    this.#sounds.note(this.#found().size - 1);
    void this.#narrator.say(this.#partOfAnswer(cards[i]));
  }

  #actOf(found: boolean, wrong: boolean, right: boolean): Act {
    if (found) return 'joy';
    if (wrong) return 'no';
    return right && this.hint() ? 'hint' : 'rest';
  }

  async #showBefore(count: number): Promise<void> {
    this.#phase.set('before');
    void this.#narrator.prompt(this.#narrator.words().look);
    await this.#wait(MS_TO_LOOK + count * MS_TO_LOOK_AT_EACH);
    this.#sounds.play('slide');
    this.#phase.set('hidden');
    await this.#wait(MS_HIDDEN);
  }

  protected readonly _hidden = computed(() => this.#phase() === 'hidden');

  #partOfAnswer(card: Card): string {
    const words = this.#narrator.words();
    return this.round().ask.ask === 'findAll'
      ? words.numbers[this.#found().size]
      : words.name(card);
  }

  async #finish(card: Card): Promise<void> {
    this.#phase.set('over');
    this.#sounds.play('right');
    await this.#narrator.say(this.#closing(card));
    if (card.kind === 'picture' && isFriend(card.picture)) this.#sounds.call(card.picture);
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  #closing(card: Card): string {
    const { ask } = this.round();
    const words = this.#narrator.words();
    if (ask.ask === 'gone' && card.kind === 'picture') return words.isGone(card.picture);
    if (ask.ask === 'findAll' || ask.ask === 'findBoth') return this.#narrator.praise();
    return words.yes(card);
  }
}
