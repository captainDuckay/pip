import { DOCUMENT, Injectable, effect, inject } from '@angular/core';
import { FriendName } from '../art/types';
import { Progress } from '../progress/progress';
import { CALLS, CUES, SCALE } from './constants';
import { Tone } from './models';
import { CueName } from './types';

const LOUDEST = 0.22;
const SILENCE = 0.0001;
const ATTACK_SECONDS = 0.012;
const NOTE_SECONDS = 0.7;
/** How far a trembling pitch strays, as a share of the pitch. */
const TREMBLE_SHARE = 0.06;
const NOISE_SECONDS = 1;

/** The sounds of the game, made by the browser's own synthesizer. */
@Injectable({ providedIn: 'root' })
export class Sounds {
  readonly #wanted = inject(Progress);
  readonly #document = inject(DOCUMENT);
  #context?: AudioContext;
  #output?: AudioNode;
  #noise?: AudioBuffer;

  constructor() {
    this.#document.addEventListener('visibilitychange', () => {
      if (this.#document.hidden) void this.#context?.suspend();
      else void this.#context?.resume();
    });
    effect(() => {
      if (!this.#wanted.keepsake().sounds) void this.#context?.suspend();
      else void this.#context?.resume();
    });
  }

  /** Browsers stay silent until someone touches the page. Call this from that touch. */
  unlock(): void {
    if (typeof AudioContext === 'undefined') return;
    this.#context ??= new AudioContext();
    this.#output ??= this.#connect(this.#context);
    void this.#context.resume();
  }

  play(cue: CueName): void {
    this.#sound(CUES[cue]);
  }

  /** A note of the scale. Past the last one it starts again. */
  note(step: number): void {
    this.#sound([{ wave: 'triangle', from: SCALE[step % SCALE.length], seconds: NOTE_SECONDS }]);
  }

  /** What a friend says, and whether it says anything. */
  call(friend: FriendName): boolean {
    const call = CALLS[friend];
    if (call) this.#sound(call);
    return !!call;
  }

  #sound(tones: readonly Tone[]): void {
    if (!this.#wanted.keepsake().sounds) return;
    for (const tone of tones) this.#start(tone);
  }

  #start({ wave, from, to = from, seconds, at = 0, loudness = 1, trembles }: Tone): void {
    const context = this.#context;
    if (!context || !this.#output) return;
    const start = context.currentTime + at;
    const end = start + seconds;
    const gain = new GainNode(context, { gain: SILENCE });
    gain.gain.setValueAtTime(SILENCE, start);
    gain.gain.exponentialRampToValueAtTime(LOUDEST * loudness, start + ATTACK_SECONDS);
    gain.gain.exponentialRampToValueAtTime(SILENCE, end);
    gain.connect(this.#output);

    const { source, pitch } =
      wave === 'noise' ? this.#noiseThrough(context, gain) : this.#oscillate(context, wave, gain);
    pitch.setValueAtTime(from, start);
    pitch.exponentialRampToValueAtTime(to, end);
    source.start(start);
    source.stop(end);
    if (trembles) this.#tremble(context, pitch, from * TREMBLE_SHARE, trembles, start, end);
  }

  #oscillate(context: AudioContext, type: OscillatorType, output: AudioNode) {
    const source = new OscillatorNode(context, { type });
    source.connect(output);
    return { source, pitch: source.frequency };
  }

  #noiseThrough(context: AudioContext, output: AudioNode) {
    this.#noise ??= this.#makeNoise(context);
    const source = new AudioBufferSourceNode(context, { buffer: this.#noise });
    const colour = new BiquadFilterNode(context, { type: 'bandpass', Q: 1.2 });
    source.connect(colour).connect(output);
    return { source, pitch: colour.frequency };
  }

  #tremble(
    context: AudioContext,
    pitch: AudioParam,
    depth: number,
    rate: number,
    start: number,
    end: number,
  ): void {
    const wobble = new OscillatorNode(context, { frequency: rate });
    wobble.connect(new GainNode(context, { gain: depth })).connect(pitch);
    wobble.start(start);
    wobble.stop(end);
  }

  #makeNoise(context: AudioContext): AudioBuffer {
    const { sampleRate } = context;
    const buffer = context.createBuffer(1, NOISE_SECONDS * sampleRate, sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    return buffer;
  }

  #connect(context: AudioContext): AudioNode {
    const output = new DynamicsCompressorNode(context);
    output.connect(context.destination);
    return output;
  }
}
