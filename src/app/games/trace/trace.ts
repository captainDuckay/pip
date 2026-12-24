import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { picture } from '../../art/pictures';
import { Point } from '../../art/types';
import { CARD_SIDES } from '../../cards/constants';
import { pictureCard } from '../../cards/functions';
import { CutOut } from '../../cut-out/cut-out';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { Narrator } from '../../narrator/narrator';
import { TraceRound } from '../../rounds/models';
import { TRACE_PATHS } from '../../rounds/paths';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { advance, boardOf, isAtGoal, printPath, settled, shareDone, tracksOf } from './functions';
import { Step } from './models';

const PIP_SIDE = 26;
/** How much of Pip is above the point he stands on. */
const PIP_RISE = 21;
const GOAL_SIDE = CARD_SIDES[1];
const STEP_UNITS = 8;
const NOTES_ON_THE_WAY = 8;

const MS_TO_ENJOY = 900;

/** Lead Pip along a path with a finger. Whoever lifts it goes on from the same place. */
@Component({
  selector: 'app-trace',
  imports: [CutOut, Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trace.html',
  styleUrls: ['../board.css', './trace.css'],
})
export class Trace implements OnInit {
  readonly round = input.required<TraceRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  protected readonly _board = viewChild.required<ElementRef<HTMLElement>>('board');

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #tracks = computed(() => tracksOf(TRACE_PATHS[this.round().path]));
  readonly #area = computed(() => boardOf(this.#tracks()));
  readonly #step = signal<Step>({ stroke: 0, along: 0 });
  readonly #over = signal(false);
  #finger: Point | null = null;

  protected readonly _labels = computed(() => this.#narrator.words().labels);
  protected readonly _road = computed(() => printPath(this.#tracks(), this.#area(), this.#step()));
  protected readonly _layouts = computed(() => [this.#area()]);

  protected readonly _pip = computed(() => {
    const { stroke, along } = this.#step();
    const [x, y] = this.#tracks()[stroke][along];
    return {
      x: Math.round(x) - this.#area().x - PIP_SIDE / 2,
      y: Math.round(y) - this.#area().y - PIP_RISE,
      print: picture('chick', PIP_SIDE, this.#over() ? 'happy' : 'awake'),
      act: this.#pipAct(),
    };
  });

  protected readonly _goal = computed(() => {
    const track = this.#tracks()[this.#tracks().length - 1];
    const [x, y] = track[track.length - 1];
    return {
      x: Math.round(x) - this.#area().x - GOAL_SIDE / 2,
      y: Math.round(y) - this.#area().y - GOAL_SIDE / 2,
      print: picture(this.round().ask.ask === 'walk' ? 'house' : 'star', GOAL_SIDE),
      act: (this.#over() ? 'joy' : 'rest') as Act,
    };
  });

  protected readonly _progress = computed(() =>
    this._labels().progress(
      Math.floor(shareDone(this.#tracks(), this.#step()) * NOTES_ON_THE_WAY),
      NOTES_ON_THE_WAY,
    ),
  );

  ngOnInit(): void {
    void this.#narrator.ask(this.round().ask);
  }

  protected _press(event: PointerEvent): void {
    if (event.button !== 0) return;
    this.#finger = this.#pointUnder(event);
    this.#follow(this.#finger);
  }

  protected _drag(event: PointerEvent): void {
    if (!this.#finger) return;
    const from = this.#finger;
    const to = this.#pointUnder(event);
    // A quick finger is only reported now and then, and Pip must not lose it in between.
    const steps = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 2));
    for (let i = 1; i <= steps; i++) {
      const share = i / steps;
      this.#follow([from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share]);
    }
    this.#finger = to;
  }

  protected _lift(): void {
    this.#finger = null;
  }

  protected _walk(): void {
    const { stroke, along } = this.#step();
    this.#go(Math.min(this.#tracks()[stroke].length - 1, along + STEP_UNITS));
  }

  #follow(finger: Point): void {
    const { stroke, along } = this.#step();
    this.#go(advance(this.#tracks()[stroke], along, finger, this.round().reach));
  }

  #go(along: number): void {
    const { stroke, along: before } = this.#step();
    if (this.#over() || along === before) return;
    const tracks = this.#tracks();
    const noteAt = (step: Step) => Math.floor(shareDone(tracks, step) * NOTES_ON_THE_WAY);
    const reached: Step = { stroke, along };
    if (noteAt(reached) > noteAt(this.#step())) this.#sounds.note(noteAt(reached) - 1);
    if (isAtGoal(tracks, reached)) {
      this.#step.set(reached);
      void this.#finish();
      return;
    }
    const next = settled(tracks, reached);
    // A new stroke begins somewhere else, so the finger has to come and fetch Pip there.
    if (next.stroke !== stroke) this.#finger = null;
    this.#step.set(next);
  }

  async #finish(): Promise<void> {
    this.#over.set(true);
    this.#sounds.play('right');
    await this.#narrator.say(this.#closing());
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  #closing(): string {
    const { ask } = this.round();
    const words = this.#narrator.words();
    if (ask.ask === 'draw') return words.yes(pictureCard(ask.figure));
    if (ask.ask === 'write' && /\d/.test(ask.sign)) {
      return words.yes({ kind: 'digit', count: Number(ask.sign) });
    }
    return this.#narrator.praise();
  }

  #pointUnder({ clientX, clientY }: PointerEvent): Point {
    const { left, top, width } = this._board().nativeElement.getBoundingClientRect();
    const area = this.#area();
    const tile = width / area.width;
    return [(clientX - left) / tile + area.x, (clientY - top) / tile + area.y];
  }

  #pipAct(): Act {
    if (this.#over()) return 'joy';
    return this.hint() ? 'hint' : 'rest';
  }
}
