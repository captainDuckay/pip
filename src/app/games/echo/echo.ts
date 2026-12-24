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
import { PICTURE_SIDE } from '../../art/constants';
import { printSteps } from '../../art/strips';
import { CutOut } from '../../cut-out/cut-out';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { grid, grids, together } from '../../fit/functions';
import { Narrator } from '../../narrator/narrator';
import { EchoRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { extentOf } from '../functions';

const SINGER_GAP = 14;
const APART = 18;
/** Singers are this many notes of the scale apart. */
const NOTE_STEP = 1;

const MS_PER_NOTE = 750;
const MS_BETWEEN_NOTES = 120;
const MS_BEFORE_AGAIN = 500;
const MS_TO_ENJOY = 900;

/** Hear a tune sung by friends, and play it back. */
@Component({
  selector: 'app-echo',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './echo.html',
  styleUrl: '../board.css',
})
export class Echo implements OnInit {
  readonly round = input.required<EchoRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #phase = signal<'listening' | 'playing' | 'over'>('listening');
  readonly #singing = signal<number | null>(null);
  readonly #refused = signal<number | null>(null);
  /** How many notes have been played back. */
  readonly #played = signal(0);

  protected readonly _tune = computed(() => printSteps(this.round().tune.length, this.#played()));
  protected readonly _progress = computed(() =>
    this.#narrator.words().labels.progress(this.#played(), this.round().tune.length),
  );

  protected readonly _layouts = computed(() => {
    const singer = { width: PICTURE_SIDE, height: PICTURE_SIDE };
    const notes = grid([extentOf(this._tune())], 1, 0);
    return together(
      [notes],
      grids(
        this.round().singers.map(() => singer),
        SINGER_GAP,
      ),
      APART,
    );
  });

  protected readonly _singers = computed(() => {
    const { singers, tune } = this.round();
    const words = this.#narrator.words();
    const next = this.#phase() === 'playing' && this.hint() ? tune[this.#played()] : null;
    return singers.map((friend, i) => {
      const isSinging = this.#singing() === i || this.#phase() === 'over';
      return {
        print: picture(friend, PICTURE_SIDE, isSinging ? 'happy' : 'awake'),
        label: words.nouns[friend].the,
        act: this.#actOf(i, isSinging, next),
      };
    });
  });

  async ngOnInit(): Promise<void> {
    await this.#narrator.ask(this.round().ask);
    await this.#sing();
  }

  protected async _play(i: number): Promise<void> {
    if (this.#phase() !== 'playing') return;
    const { tune } = this.round();
    this.#refused.set(null);
    this.#sounds.note(i * NOTE_STEP);
    if (tune[this.#played()] !== i) {
      await this.#again(i);
      return;
    }
    this.#played.update((played) => played + 1);
    if (this.#played() === tune.length) await this.#finish();
    else await this.#showNote(i);
  }

  async #sing(): Promise<void> {
    this.#phase.set('listening');
    this.#played.set(0);
    for (const note of this.round().tune) {
      this.#sounds.note(note * NOTE_STEP);
      await this.#showNote(note);
    }
    this.#phase.set('playing');
    void this.#narrator.prompt(this.#narrator.words().yourTurn);
  }

  /** The singer hops for as long as its note sounds, and lands before the next. */
  async #showNote(i: number): Promise<void> {
    this.#singing.set(i);
    await this.#wait(MS_PER_NOTE);
    this.#singing.set(null);
    await this.#wait(MS_BETWEEN_NOTES);
  }

  async #again(i: number): Promise<void> {
    this.#phase.set('listening');
    this.#refused.set(i);
    this.missed.emit();
    await this.#wait(MS_BEFORE_AGAIN);
    await this.#narrator.say(this.#narrator.words().tryAgain);
    this.#refused.set(null);
    await this.#sing();
  }

  async #finish(): Promise<void> {
    this.#phase.set('over');
    await this.#wait(MS_BEFORE_AGAIN);
    this.#sounds.play('right');
    await this.#narrator.say(this.#narrator.praise());
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  #actOf(i: number, isSinging: boolean, next: number | null): Act {
    if (isSinging) return 'joy';
    if (this.#refused() === i) return 'no';
    return next === i ? 'hint' : 'rest';
  }
}
