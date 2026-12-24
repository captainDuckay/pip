import { ChangeDetectionStrategy, Component, OnInit, inject, output } from '@angular/core';
import { ReliefSurface, ReliefText } from '@captainduckay/relief';
import { picture } from '../art/pictures';
import { Narrator } from '../narrator/narrator';
import { Nest } from '../nest/nest';
import { Sounds } from '../sound/sounds';

/** Pip hatches. Browsers only let a page make sounds once it has been tapped, and this is that tap. */
@Component({
  selector: 'app-start',
  imports: [Nest, ReliefSurface, ReliefText],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './start.html',
  styleUrls: ['../plane.css', '../screen.css', './start.css'],
})
export class Start implements OnInit {
  readonly started = output<void>();

  readonly #narrator = inject(Narrator);
  readonly #sounds = inject(Sounds);

  protected readonly _line = this.#narrator.line;
  protected readonly _pip = picture('chick', 48, 'happy');

  ngOnInit(): void {
    void this.#narrator.prompt(this.#narrator.words().tapTheEgg);
  }

  protected async _greet(): Promise<void> {
    this.#sounds.call('chick');
    await this.#narrator.prompt(this.#narrator.words().hello);
    this.started.emit();
  }
}
