import { ChangeDetectionStrategy, Component, computed, inject, model, signal } from '@angular/core';
import {
  RadioOption,
  ReliefButton,
  ReliefDialog,
  ReliefRadioGroup,
  ReliefSegmented,
  ReliefSurface,
  ReliefSwitch,
  ReliefText,
  SegmentOption,
} from '@captainduckay/relief';
import { LANDS } from '../lands/lands';
import { Narrator } from '../narrator/narrator';
import { NAP_MINUTES } from '../progress/constants';
import { LEVEL_COUNT, countDone } from '../progress/functions';
import { Progress } from '../progress/progress';
import { Voice } from '../sound/voice';
import { Language } from '../talk/types';

const LANGUAGES: readonly (SegmentOption & { readonly value: Language })[] = [
  { value: 'en', label: 'English' },
  { value: 'da', label: 'Dansk' },
];

/** Choices for whoever sits beside the child, and what each land is good for. */
@Component({
  selector: 'app-grown-ups',
  imports: [
    ReliefButton,
    ReliefDialog,
    ReliefRadioGroup,
    ReliefSegmented,
    ReliefSurface,
    ReliefSwitch,
    ReliefText,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './grown-ups.html',
  styleUrls: ['../plane.css', './grown-ups.css'],
})
export class GrownUps {
  readonly open = model(false);

  readonly #progress = inject(Progress);
  readonly #words = inject(Narrator).words;

  protected readonly _languages = LANGUAGES;
  protected readonly _keepsake = this.#progress.keepsake;
  protected readonly _labels = computed(() => this.#words().labels);
  protected readonly _hasVoice = inject(Voice).available;
  protected readonly _isForgetting = signal(false);

  protected readonly _done = computed(() =>
    this._labels().progress(countDone(this._keepsake()), LEVEL_COUNT),
  );
  protected readonly _nap = computed(() => `${this._keepsake().nap}`);
  protected readonly _naps = computed((): RadioOption[] =>
    NAP_MINUTES.map((minutes) => ({
      value: `${minutes}`,
      label: minutes ? this._labels().napAfter(minutes) : this._labels().napOff,
    })),
  );
  protected readonly _lands = computed(() =>
    LANDS.map(({ name }) => ({ key: name, ...this.#words().lands[name] })),
  );

  protected _speak(language: string): void {
    const known = LANGUAGES.find(({ value }) => value === language);
    if (known) this.#progress.change({ language: known.value });
  }

  protected _useVoice(voice: boolean): void {
    this.#progress.change({ voice });
  }

  protected _useSounds(sounds: boolean): void {
    this.#progress.change({ sounds });
  }

  protected _openAll(openAll: boolean): void {
    this.#progress.change({ openAll });
  }

  protected _napAfter(minutes: string): void {
    this.#progress.change({ nap: Number(minutes) });
  }

  protected _forget(): void {
    this.#progress.startOver();
    this._isForgetting.set(false);
  }
}
