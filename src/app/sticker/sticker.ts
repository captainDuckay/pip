import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { Print } from '../art/models';
import { ColourName } from '../cards/types';
import { CutOut } from '../cut-out/cut-out';
import { Act } from '../cut-out/types';
import { Tap } from '../tap/tap';

/** A cut-out to tap, forgiving of small fingers. */
@Component({
  selector: 'button[app-sticker]',
  imports: [CutOut],
  hostDirectives: [{ directive: Tap, outputs: ['appTap'] }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sticker.html',
  styleUrl: './sticker.css',
  host: { type: 'button', '[attr.aria-label]': 'label()' },
})
export class Sticker {
  readonly print = input.required<Print>();
  /** The accessible name: what the picture shows. */
  readonly label = input.required<string>();
  readonly colour = input<ColourName | undefined>(undefined);
  readonly bare = input(false, { transform: booleanAttribute });
  readonly act = input<Act>('rest');
  readonly elevation = input(1.3);
}
