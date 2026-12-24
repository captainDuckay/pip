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
import { colourOf, isMark, pictureCard, printCard } from '../../cards/functions';
import { Act } from '../../cut-out/types';
import { Fit } from '../../fit/fit';
import { grid, grids, together } from '../../fit/functions';
import { Arrangement, Box } from '../../fit/models';
import { Narrator } from '../../narrator/narrator';
import { PlaceRound } from '../../rounds/models';
import { Sounds } from '../../sound/sounds';
import { Sticker } from '../../sticker/sticker';
import { injectWait } from '../../timing/wait';
import { cardExtent, extentOf } from '../functions';
import { headroom, seatOf, spotUnder } from './functions';
import { Held } from './models';

const SPOT_GAP = 12;
const PIECE_GAP = 10;
const APART = 18;
/** Less than this, in tiles, is a tap and not a move. */
const MOVED = 3;
const HELD_ELEVATION = 3;

const MS_TO_ENJOY = 900;

/** Move every piece to where it belongs: drag it, or tap it and then its place. */
@Component({
  selector: 'app-place',
  imports: [Fit, Sticker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './place.html',
  styleUrls: ['../board.css', './place.css'],
})
export class PlacePieces implements OnInit {
  readonly round = input.required<PlaceRound>();
  readonly hint = input(false);
  readonly solved = output<void>();
  readonly missed = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);
  readonly #wait = injectWait();

  readonly #seated = signal<ReadonlyMap<number, number>>(new Map());
  readonly #held = signal<Held | null>(null);
  /** The piece that goes wherever is tapped next. */
  readonly #chosen = signal<number | null>(null);
  readonly #refused = signal<number | null>(null);
  readonly #praised = signal<number | null>(null);
  readonly #over = signal(false);

  protected readonly _layouts = computed((): Arrangement[] => {
    const { spots, pieces, seat, columns, ask } = this.round();
    const room = seat === 'above' ? this.#headrooms() : [];
    const places = spots.map(({ card }, i) => {
      const { width, height } = cardExtent(card);
      return { width, height: height + (room[i] ?? 0) };
    });
    const isRow = ask.ask === 'order' || seat === 'above';
    const board = columns
      ? [grid(places, columns, 0)]
      : grids(places, SPOT_GAP, isRow ? 1 : Infinity);
    return together(
      board,
      grids(
        pieces.map(({ card }) => cardExtent(card)),
        PIECE_GAP,
      ),
      APART,
    );
  });

  /** The room above each spot for what goes on top of it. */
  readonly #headrooms = computed(() => {
    const { spots, pieces } = this.round();
    return spots.map(({ takes }) => {
      const piece = pieces.find(({ goes }) => goes === takes);
      return piece ? headroom(cardExtent(piece.card)) : 0;
    });
  });

  protected readonly _spots = computed(() => {
    const words = this.#narrator.words();
    const next = this.#nextHint();
    return this.round().spots.map(({ card }, i) => ({
      print: printCard(card, this.#praised() === i ? 'happy' : 'awake'),
      colour: colourOf(card),
      bare: isMark(card),
      label: words.labels.place(card),
      act: this.#spotAct(i, next?.spot),
    }));
  });

  protected readonly _pieces = computed(() => {
    const words = this.#narrator.words();
    const next = this.#nextHint();
    return this.round().pieces.map(({ card }, i) => {
      const isSeated = this.#seated().has(i);
      const isHeld = this.#held()?.piece === i || this.#chosen() === i;
      return {
        print: printCard(card, isSeated ? 'happy' : 'awake'),
        colour: colourOf(card),
        label: words.name(card),
        act: this.#pieceAct(i, isSeated, next?.piece),
        elevation: isHeld ? HELD_ELEVATION : 1.3,
        isHeld,
        isChosen: this.#chosen() === i,
        isMoving: this.#held()?.piece === i,
        isSeated,
        isGone: isSeated && this.round().seat === 'swallowed',
      };
    });
  });

  ngOnInit(): void {
    void this.#narrator.ask(this.round().ask);
  }

  protected _spotPlace(layout: Arrangement, i: number): Box {
    const { x, y } = layout.places[i];
    const room = this.round().seat === 'above' ? this.#headrooms()[i] : 0;
    return { x, y: y + room, ...cardExtent(this.round().spots[i].card) };
  }

  protected _piecePlace(layout: Arrangement, i: number): Box {
    const { spots, pieces, seat } = this.round();
    const extent = cardExtent(pieces[i].card);
    const spot = this.#seated().get(i);
    if (spot !== undefined) {
      return { ...seatOf(seat, this._spotPlace(layout, spot), extent), ...extent };
    }
    const { x, y } = layout.places[spots.length + i];
    const held = this.#held();
    return held?.piece === i ? { x: x + held.dx, y: y + held.dy, ...extent } : { x, y, ...extent };
  }

  protected _grab(event: PointerEvent, piece: number): void {
    if (this.#over() || this.#held() || this.#seated().has(piece) || event.button !== 0) return;
    const element = event.currentTarget as HTMLElement;
    if (event.isTrusted) element.setPointerCapture(event.pointerId);
    this.#refused.set(null);
    this.#sounds.play('lift');
    this.#held.set({
      piece,
      pointer: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      tile: element.getBoundingClientRect().width / extentOf(this._pieces()[piece].print).width,
      dx: 0,
      dy: 0,
    });
  }

  protected _move(event: PointerEvent): void {
    const held = this.#held();
    if (held?.pointer !== event.pointerId) return;
    this.#held.set({
      ...held,
      dx: Math.round((event.clientX - held.startX) / held.tile),
      dy: Math.round((event.clientY - held.startY) / held.tile),
    });
  }

  protected _drop(event: PointerEvent, layout: Arrangement): void {
    const held = this.#held();
    if (held?.pointer !== event.pointerId) return;
    if (Math.hypot(held.dx, held.dy) < MOVED) {
      this.#held.set(null);
      this.#choose(held.piece);
      return;
    }
    const open = this.#openSpots();
    const over = spotUnder(
      this._piecePlace(layout, held.piece),
      open.map((spot) => this.#target(layout, spot, held.piece)),
    );
    this.#held.set(null);
    this.#chosen.set(null);
    if (over !== null) this.#put(held.piece, open[over]);
  }

  protected _letGo(event: PointerEvent): void {
    if (this.#held()?.pointer === event.pointerId) this.#held.set(null);
  }

  /** For the keyboard: a pointer picks a piece up instead. */
  protected _pick(event: MouseEvent, piece: number): void {
    const isPointer = event.detail > 0;
    if (!isPointer && !this.#over()) this.#choose(piece);
  }

  protected _tapSpot(spot: number): void {
    const piece = this.#chosen();
    if (piece === null || !this.#openSpots().includes(spot)) return;
    this.#chosen.set(null);
    this.#put(piece, spot);
  }

  #choose(piece: number): void {
    this.#chosen.update((chosen) => (chosen === piece ? null : piece));
    void this.#narrator.say(this.#narrator.words().name(this.round().pieces[piece].card));
  }

  /** Where a piece would land, to measure how close it is held. */
  #target(layout: Arrangement, spot: number, piece: number): Box {
    const box = this._spotPlace(layout, spot);
    const { seat, pieces } = this.round();
    if (seat !== 'above') return box;
    const extent = cardExtent(pieces[piece].card);
    return { ...seatOf(seat, box, extent), width: box.width, height: extent.height + box.height };
  }

  #openSpots(): number[] {
    const { spots, seat } = this.round();
    const taken = new Set(this.#seated().values());
    return spots.flatMap((_, i) => (seat === 'swallowed' || !taken.has(i) ? i : []));
  }

  #put(piece: number, spot: number): void {
    const { spots, pieces } = this.round();
    if (spots[spot].takes !== pieces[piece].goes) {
      this.#refused.set(piece);
      this.#sounds.play('no');
      this.missed.emit();
      return;
    }
    this.#seated.update((seated) => new Map(seated).set(piece, spot));
    this.#praised.set(spot);
    this.#sounds.note(this.#seated().size - 1);
    if (this.#seated().size === pieces.length) void this.#finish();
  }

  async #finish(): Promise<void> {
    const { ask } = this.round();
    this.#over.set(true);
    this.#sounds.play('right');
    const words = this.#narrator.words();
    await this.#narrator.say(
      ask.ask === 'puzzle' ? words.yes(pictureCard(ask.picture)) : this.#narrator.praise(),
    );
    await this.#wait(MS_TO_ENJOY);
    this.solved.emit();
  }

  readonly #nextHint = computed(() => {
    if (!this.hint() || this.#over()) return null;
    const { spots, pieces } = this.round();
    const piece = this.#chosen() ?? pieces.findIndex((_, i) => !this.#seated().has(i));
    const spot = this.#openSpots().find((i) => spots[i].takes === pieces[piece]?.goes);
    return { piece, spot };
  });

  #spotAct(spot: number, hinted: number | undefined): Act {
    if (spot === hinted) return 'hint';
    const isAlive = this.round().seat !== 'inside';
    return isAlive && this.#praised() === spot ? 'joy' : 'rest';
  }

  #pieceAct(piece: number, isSeated: boolean, hinted: number | undefined): Act {
    if (this.#refused() === piece) return 'no';
    if (piece === hinted) return 'hint';
    return isSeated && this.#over() && !this.round().columns ? 'joy' : 'rest';
  }
}
