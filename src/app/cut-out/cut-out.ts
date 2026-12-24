import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { ReliefTiles } from '@captainduckay/relief';
import { Print } from '../art/models';
import { PAINTS } from '../cards/constants';
import { ColourName } from '../cards/types';
import { PAPER_EDGE, paperPath } from './functions';
import { Act } from './types';

/** A drawing on its own piece of paper, cut out along its edge. The paper can be painted. */
@Component({
  selector: 'app-cut-out',
  imports: [ReliefTiles],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cut-out.html',
  styleUrl: './cut-out.css',
  host: {
    '[attr.data-act]': 'act()',
    '[style.--paper-edge]': '_edge',
    '[style.--paint]': '_paint()',
    '[style.width]': '_width()',
    '[style.height]': '_height()',
  },
})
export class CutOut {
  readonly print = input.required<Print>();
  readonly colour = input<ColourName | undefined>(undefined);
  /** Drawn straight on the plane, without paper. */
  readonly bare = input(false, { transform: booleanAttribute });
  readonly act = input<Act>('rest');
  readonly elevation = input(1.3);

  protected readonly _edge = PAPER_EDGE;
  protected readonly _paint = computed(() => {
    const colour = this.colour();
    return colour ? PAINTS[colour] : null;
  });
  protected readonly _path = computed(() => (this.bare() ? null : paperPath(this.print().shape)));
  protected readonly _box = computed(() => {
    const { width, height } = this.print().tiles;
    return `0 0 ${width + 2 * PAPER_EDGE} ${height + 2 * PAPER_EDGE}`;
  });
  protected readonly _width = computed(() => `calc(var(--rl-u) * ${this.print().tiles.width})`);
  protected readonly _height = computed(() => `calc(var(--rl-u) * ${this.print().tiles.height})`);
}
