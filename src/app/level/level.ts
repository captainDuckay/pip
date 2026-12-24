import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ReliefIconButton, ReliefSurface } from '@captainduckay/relief';
import { Random } from '../random/types';
import { printSteps } from '../art/strips';
import { CutOut } from '../cut-out/cut-out';
import { Choose } from '../games/choose/choose';
import { Echo } from '../games/echo/echo';
import { Feed } from '../games/feed/feed';
import { Hide } from '../games/hide/hide';
import { Mix } from '../games/mix/mix';
import { Pairs } from '../games/pairs/pairs';
import { PlacePieces } from '../games/place/place';
import { Trace } from '../games/trace/trace';
import { dealRound, fingerprint, nextRung } from '../lands/functions';
import { Land } from '../lands/models';
import { Narrator } from '../narrator/narrator';
import { Round } from '../rounds/types';
import { Says } from '../says/says';

/** Quiet for this long, and Pip asks again and shows the way. */
const IDLE_MS = 13000;
const LONGER_IDLE_MS = 25000;
/** After this many reminders the child has gone to do something else. */
const REMINDERS = 3;

/** The rounds of a level, one after the other, each as hard as the last one showed it can be. */
@Component({
  selector: 'app-level',
  imports: [
    Choose,
    CutOut,
    Echo,
    Feed,
    Hide,
    Mix,
    Pairs,
    PlacePieces,
    ReliefIconButton,
    ReliefSurface,
    Says,
    Trace,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './level.html',
  styleUrls: ['../plane.css', '../screen.css', './level.css'],
  host: { '(pointerdown)': '_stir()', '(keydown)': '_stir()' },
})
export class LevelPlay implements OnInit {
  readonly land = input.required<Land>();
  /** The place of the level in its land, from 0. */
  readonly number = input.required<number>();
  readonly random = input<Random>(Math.random);
  readonly finished = output<void>();
  readonly left = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #level = computed(() => this.land().levels[this.number()]);

  readonly #index = signal(0);
  readonly #round = signal<Round | null>(null);
  readonly #reminders = signal(0);
  /** Goes up whenever the child does something. */
  readonly #stirred = signal(0);
  readonly #asked: string[] = [];
  #rung = 0;
  #misses = 0;

  protected readonly _labels = computed(() => this.#narrator.words().labels);
  protected readonly _hint = computed(() => this.#reminders() > 0);
  /** In a list, so that every round gets a game of its own, even one that looks the same. */
  protected readonly _rounds = computed(() => {
    const round = this.#round();
    return round ? [{ index: this.#index(), round }] : [];
  });
  protected readonly _steps = computed(() => printSteps(this.#level().rounds, this.#index()));
  protected readonly _progress = computed(() =>
    this._labels().progress(this.#index(), this.#level().rounds),
  );

  constructor() {
    effect((onCleanup) => {
      this.#stirred();
      this.#narrator.line();
      const reminders = this.#reminders();
      if (reminders === REMINDERS) return;
      const timer = setTimeout(
        () => {
          this.#reminders.set(reminders + 1);
          void this.#narrator.repeat();
        },
        reminders ? LONGER_IDLE_MS : IDLE_MS,
      );
      onCleanup(() => clearTimeout(timer));
    });
  }

  ngOnInit(): void {
    this.#deal();
  }

  protected _stir(): void {
    this.#reminders.set(0);
    this.#stirred.update((times) => times + 1);
  }

  protected _miss(): void {
    this.#misses++;
  }

  protected _solve(): void {
    const { rounds } = this.#level();
    this.#rung = nextRung(this.#rung, this.#misses, rounds);
    this.#index.update((index) => index + 1);
    this._stir();
    if (this.#index() < rounds) {
      this.#deal();
      return;
    }
    this.#round.set(null);
    this.finished.emit();
  }

  #deal(): void {
    const dealer = { random: this.random(), rhymes: this.#narrator.words().rhymes };
    const round = dealRound(this.#level(), this.#index(), this.#rung, dealer, this.#asked);
    this.#misses = 0;
    this.#asked.push(fingerprint(round));
    this.#round.set(round);
  }
}
