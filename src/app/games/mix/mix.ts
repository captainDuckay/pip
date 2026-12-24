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
import { POT } from '../../art/props';
import { ColourName } from '../../cards/types';
import { CutOut } from '../../cut-out/cut-out';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { grid, grids, together } from '../../fit/functions';
import { Narrator } from '../../narrator/narrator';
import { MixRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { extentOf } from '../functions';
import { mixed } from './functions';

const PICTURE_SIDE = 72;
const POT_GAP = 12;
const APART = 20;

const MS_TO_SEE = 900;
const MS_TO_ENJOY = 900;

/** Pour two pots of paint over a picture to give it the colour that was asked for. */
@Component({
  selector: 'app-mix',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mix.html',
  styleUrl: '../board.css',
})
export class Mix implements OnInit {
  readonly round = input.required<MixRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  protected readonly _pot = POT;
  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #poured = signal<readonly ColourName[]>([]);
  readonly #phase = signal<'pouring' | 'washing' | 'over'>('pouring');

  protected readonly _layouts = computed(() => {
    const canvas = grid([{ width: PICTURE_SIDE, height: PICTURE_SIDE }], 1, 0);
    return together(
      [canvas],
      grids(
        this.round().pots.map(() => extentOf(POT)),
        POT_GAP,
      ),
      APART,
    );
  });

  readonly #colour = computed((): ColourName | undefined => {
    const [one, other] = this.#poured();
    return other ? (mixed(one, other) ?? undefined) : one;
  });

  protected readonly _picture = computed(() => {
    const { picture: name } = this.round();
    const isOver = this.#phase() === 'over';
    return {
      print: picture(name, PICTURE_SIDE, isOver ? 'happy' : 'awake'),
      colour: this.#colour(),
      label: this.#narrator
        .words()
        .name({ kind: 'picture', picture: name, colour: this.#colour() }),
      act: this.#pictureAct(),
    };
  });

  protected readonly _pots = computed(() => {
    const { pots, goal } = this.round();
    const [poured] = this.#poured();
    const next = pots.find(
      (one) => one !== poured && pots.some((other) => mixed(poured ?? other, one) === goal),
    );
    return pots.map((colour) => ({
      colour,
      label: this.#narrator.words().labels.pot(colour),
      act: (this.hint() && colour === next ? 'hint' : 'rest') as Act,
      isEmpty: this.#phase() !== 'pouring' || this.#poured().includes(colour),
    }));
  });

  ngOnInit(): void {
    void this.#narrator.ask(this.round().ask);
  }

  protected _pour(colour: ColourName): void {
    if (this.#phase() !== 'pouring' || this.#poured().includes(colour)) return;
    this.#poured.update((poured) => [...poured, colour]);
    this.#sounds.play('splash');
    const words = this.#narrator.words();
    const [one, other] = this.#poured();
    if (!other) {
      void this.#narrator.say(words.colour(colour));
      return;
    }
    void (this.#colour() === this.round().goal ? this.#finish(one, other) : this.#wash());
  }

  /** The wrong paint is something to laugh at, and then it washes off. */
  async #wash(): Promise<void> {
    const words = this.#narrator.words();
    const { picture: name, ask } = this.round();
    const made = this.#colour();
    this.#phase.set('washing');
    this.missed.emit();
    if (made) await this.#narrator.say(words.painted(name, made));
    await this.#wait(MS_TO_SEE);
    this.#sounds.play('splash');
    this.#poured.set([]);
    this.#phase.set('pouring');
    void this.#narrator.ask(ask);
  }

  async #finish(one: ColourName, other: ColourName): Promise<void> {
    const { picture: name, goal } = this.round();
    const words = this.#narrator.words();
    this.#phase.set('over');
    await this.#wait(MS_TO_SEE);
    this.#sounds.play('right');
    await this.#narrator.say(`${words.mixed(one, other, goal)} ${words.painted(name, goal)}`);
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  #pictureAct(): Act {
    if (this.#phase() === 'over') return 'joy';
    return this.#phase() === 'washing' ? 'no' : 'rest';
  }
}
