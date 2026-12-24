import type { CUES } from './constants';

export type CueName = keyof typeof CUES;

export type Wave = OscillatorType | 'noise';
