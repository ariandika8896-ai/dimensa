export type MusicInstrument =
  | 'flute'
  | 'ney'
  | 'strings'
  | 'violin'
  | 'harp'
  | 'oud'
  | 'piano'
  | 'celesta'
  | 'marimba'
  | 'horn'
  | 'bassoon'
  | 'organ'
  | 'bell';

export type PercussionKind =
  | 'none'
  | 'soft_drum'
  | 'shaker'
  | 'darbuka_doum'
  | 'darbuka_tek'
  | 'timpani'
  | 'taiko'
  | 'snare'
  | 'sleigh';

export interface LevelMusicComposition {
  id: number;
  name: string;
  stepMs: number;
  leadInst: MusicInstrument;
  counterInst: MusicInstrument;
  padInst: MusicInstrument;
  bassInst: MusicInstrument;
  leadGain: number;
  counterGain: number;
  padGain: number;
  bassGain: number;
  percGain: number;
  reverbSend: number;
  ambientBreezeGain: number;
  // 32-step (4 bars x 8 eighth-notes) seamless looping arrays; 0 = rest
  lead: number[];
  counter: number[];
  padChords: (number[] | null)[]; // triggered on chord steps
  bass: number[];
  perc: PercussionKind[];
}

// Note frequency helpers (Hz)
const N: Record<string, number> = {
  C2: 65.41, Cs2: 69.30, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.00, Gs2: 103.83, A2: 110.00, Bb2: 116.54, B2: 123.47,
  C3: 130.81, Cs3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Gs3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Cs4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Gs4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Cs5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Gs5: 830.61, A5: 880.00, Bb5: 932.33, B5: 987.77,
  C6: 1046.50, D6: 1174.66, E6: 1318.51,
};

const COMPOSITIONS: Record<number, LevelMusicComposition> = {
  // 1. Pegunungan (Lembah Akademi Nusantara) — Grand, soothing fantasy highland orchestra
  1: {
    id: 1,
    name: 'Pegunungan',
    stepMs: 310,
    leadInst: 'flute',
    counterInst: 'harp',
    padInst: 'strings',
    bassInst: 'horn',
    leadGain: 0.14,
    counterGain: 0.09,
    padGain: 0.08,
    bassGain: 0.11,
    percGain: 0.05,
    reverbSend: 0.36,
    ambientBreezeGain: 0.012,
    lead: [
      N.D5, 0, N.G5, N.Fs5, N.D5, 0, N.B4, N.D5,
      N.E5, 0, N.D5, N.B4, N.A4, 0, 0, 0,
      N.G4, N.A4, N.B4, N.D5, N.E5, 0, N.G5, N.A5,
      N.G5, N.Fs5, N.D5, N.B4, N.A4, 0, N.G4, 0,
    ],
    counter: [
      N.G3, N.B3, N.D4, N.G4, N.Fs3, N.A3, N.D4, N.Fs4,
      N.E3, N.G3, N.B3, N.E4, N.D3, N.A3, N.D4, N.Fs4,
      N.C3, N.E3, N.G3, N.C4, N.G3, N.B3, N.D4, N.G4,
      N.A3, N.C4, N.E4, N.A4, N.D3, N.A3, N.D4, 0,
    ],
    padChords: [
      [N.G3, N.B3, N.D4], null, null, null, [N.D3, N.Fs3, N.A3], null, null, null,
      [N.E3, N.G3, N.B3], null, null, null, [N.D3, N.Fs3, N.A3], null, null, null,
      [N.C3, N.E3, N.G3], null, null, null, [N.G3, N.B3, N.D4], null, null, null,
      [N.A3, N.C4, N.E4], null, null, null, [N.D3, N.Fs3, N.A3], null, null, null,
    ],
    bass: [
      N.G2, 0, 0, 0, N.Fs2, 0, 0, 0,
      N.E2, 0, 0, 0, N.D2, 0, 0, 0,
      N.C2, 0, 0, 0, N.G2, 0, 0, 0,
      N.A2, 0, 0, 0, N.D2, 0, N.Fs2, 0,
    ],
    perc: [
      'soft_drum', 'none', 'none', 'none', 'soft_drum', 'none', 'shaker', 'none',
      'soft_drum', 'none', 'none', 'none', 'soft_drum', 'none', 'shaker', 'none',
      'soft_drum', 'none', 'none', 'none', 'soft_drum', 'none', 'shaker', 'none',
      'soft_drum', 'none', 'shaker', 'none', 'soft_drum', 'none', 'none', 'none',
    ],
  },

  // 2. Panen Raya (Musim Panen Raya) — Warm sunny pastoral acoustic folk
  2: {
    id: 2,
    name: 'Panen Raya',
    stepMs: 280,
    leadInst: 'flute',
    counterInst: 'marimba',
    padInst: 'strings',
    bassInst: 'horn',
    leadGain: 0.13,
    counterGain: 0.10,
    padGain: 0.06,
    bassGain: 0.10,
    percGain: 0.06,
    reverbSend: 0.25,
    ambientBreezeGain: 0,
    lead: [
      N.F4, N.G4, N.A4, 0, N.C5, N.A4, N.G4, 0,
      N.D4, N.F4, N.G4, N.A4, N.G4, 0, 0, 0,
      N.A4, N.Bb4, N.C5, 0, N.D5, N.C5, N.A4, N.G4,
      N.F4, N.G4, N.A4, N.G4, N.F4, 0, 0, 0,
    ],
    counter: [
      N.F4, N.A4, N.C5, N.A4, N.E4, N.G4, N.C5, N.G4,
      N.D4, N.F4, N.A4, N.F4, N.C4, N.E4, N.G4, N.E4,
      N.Bb3, N.D4, N.F4, N.D4, N.F4, N.A4, N.C5, N.A4,
      N.G3, N.Bb3, N.D4, N.C4, N.F3, N.A3, N.C4, 0,
    ],
    padChords: [
      [N.F3, N.A3, N.C4], null, null, null, [N.C3, N.E3, N.G3], null, null, null,
      [N.D3, N.F3, N.A3], null, null, null, [N.C3, N.E3, N.G3], null, null, null,
      [N.Bb3, N.D4, N.F4], null, null, null, [N.F3, N.A3, N.C4], null, null, null,
      [N.G3, N.Bb3, N.D4], null, [N.C3, N.E3, N.G3], null, [N.F3, N.A3, N.C4], null, null, null,
    ],
    bass: [
      N.F2, 0, N.C3, 0, N.E2, 0, N.C3, 0,
      N.D2, 0, N.A2, 0, N.C2, 0, N.G2, 0,
      N.Bb2, 0, N.F2, 0, N.F2, 0, N.C3, 0,
      N.G2, 0, N.C2, 0, N.F2, 0, 0, 0,
    ],
    perc: [
      'soft_drum', 'none', 'shaker', 'none', 'soft_drum', 'none', 'shaker', 'shaker',
      'soft_drum', 'none', 'shaker', 'none', 'soft_drum', 'none', 'shaker', 'none',
      'soft_drum', 'none', 'shaker', 'none', 'soft_drum', 'none', 'shaker', 'shaker',
      'soft_drum', 'shaker', 'soft_drum', 'none', 'soft_drum', 'none', 'shaker', 'none',
    ],
  },

  // 3. Hutan Beracun (Hujan Asam Beracun) — Eerie stealthy swamp-forest
  3: {
    id: 3,
    name: 'Hutan Beracun',
    stepMs: 330,
    leadInst: 'bassoon',
    counterInst: 'celesta',
    padInst: 'strings',
    bassInst: 'organ',
    leadGain: 0.12,
    counterGain: 0.10,
    padGain: 0.075,
    bassGain: 0.10,
    percGain: 0.045,
    reverbSend: 0.42,
    ambientBreezeGain: 0.014,
    lead: [
      N.E4, 0, N.F4, N.E4, N.G4, 0, N.Fs4, 0,
      N.E4, 0, N.B4, N.A4, N.G4, 0, 0, 0,
      N.C5, 0, N.B4, N.A4, N.G4, N.Fs4, N.E4, 0,
      N.F4, N.E4, N.D4, N.Fs4, N.E4, 0, 0, 0,
    ],
    counter: [
      0, N.E5, 0, 0, 0, N.B5, 0, N.G5,
      0, 0, N.Fs5, 0, 0, N.E5, 0, 0,
      0, N.C6, 0, 0, 0, N.G5, 0, N.E5,
      0, N.F5, 0, N.B4, 0, N.E5, 0, 0,
    ],
    padChords: [
      [N.E3, N.G3, N.B3], null, null, null, [N.F3, N.A3, N.C4], null, null, null,
      [N.E3, N.G3, N.B3], null, null, null, [N.A3, N.C4, N.E4], null, null, null,
      [N.C3, N.E3, N.G3], null, null, null, [N.G3, N.B3, N.D4], null, null, null,
      [N.F3, N.A3, N.C4], null, [N.B2, N.Fs3, N.A3], null, [N.E3, N.G3, N.B3], null, null, null,
    ],
    bass: [
      N.E2, 0, 0, 0, N.F2, 0, 0, 0,
      N.E2, 0, 0, 0, N.A2, 0, 0, 0,
      N.C2, 0, 0, 0, N.G2, 0, 0, 0,
      N.F2, 0, N.B2, 0, N.E2, 0, 0, 0,
    ],
    perc: [
      'soft_drum', 'none', 'none', 'shaker', 'none', 'none', 'soft_drum', 'none',
      'soft_drum', 'none', 'none', 'shaker', 'none', 'none', 'none', 'none',
      'soft_drum', 'none', 'none', 'shaker', 'none', 'none', 'soft_drum', 'none',
      'soft_drum', 'none', 'shaker', 'none', 'soft_drum', 'none', 'none', 'none',
    ],
  },

  // 4. Gunung Berapi (Hujan Meteor) — Dramatic energetic volcanic orchestra
  4: {
    id: 4,
    name: 'Gunung Berapi',
    stepMs: 240,
    leadInst: 'horn',
    counterInst: 'violin',
    padInst: 'strings',
    bassInst: 'organ',
    leadGain: 0.14,
    counterGain: 0.09,
    padGain: 0.08,
    bassGain: 0.12,
    percGain: 0.11,
    reverbSend: 0.3,
    ambientBreezeGain: 0,
    lead: [
      N.D4, 0, N.F4, N.G4, N.A4, 0, N.Bb4, N.A4,
      N.G4, 0, N.F4, N.E4, N.D4, 0, N.A4, 0,
      N.D5, 0, N.C5, N.Bb4, N.A4, 0, N.G4, N.F4,
      N.E4, N.F4, N.G4, N.A4, N.Cs5, 0, N.D5, 0,
    ],
    counter: [
      N.D4, N.A4, N.D4, N.A4, N.D4, N.A4, N.Bb4, N.A4,
      N.G3, N.D4, N.G3, N.D4, N.A3, N.E4, N.A3, N.E4,
      N.Bb3, N.F4, N.Bb3, N.F4, N.G3, N.D4, N.G3, N.D4,
      N.A3, N.E4, N.A3, N.E4, N.A3, N.Cs4, N.D4, 0,
    ],
    padChords: [
      [N.D3, N.F3, N.A3], null, null, null, [N.Bb2, N.D3, N.F3], null, null, null,
      [N.G3, N.Bb3, N.D4], null, null, null, [N.A3, N.Cs4, N.E4], null, null, null,
      [N.Bb2, N.D3, N.F3], null, null, null, [N.G3, N.Bb3, N.D4], null, null, null,
      [N.A3, N.Cs4, N.E4], null, null, null, [N.D3, N.F3, N.A3], null, null, null,
    ],
    bass: [
      N.D2, 0, N.D2, N.D2, N.Bb2, 0, N.Bb2, 0,
      N.G2, 0, N.G2, N.G2, N.A2, 0, N.A2, 0,
      N.Bb2, 0, N.Bb2, 0, N.G2, 0, N.G2, 0,
      N.A2, 0, N.A2, N.A2, N.D2, 0, N.D2, 0,
    ],
    perc: [
      'timpani', 'none', 'snare', 'none', 'timpani', 'none', 'snare', 'timpani',
      'timpani', 'none', 'snare', 'none', 'timpani', 'snare', 'snare', 'none',
      'timpani', 'none', 'snare', 'none', 'timpani', 'none', 'snare', 'timpani',
      'timpani', 'snare', 'timpani', 'snare', 'taiko', 'none', 'snare', 'none',
    ],
  },

  // 5. Gurun (Misteri Gurun Mesir) — Middle Eastern D Hijaz, oud/qanun & ney flute, gentle darbuka
  5: {
    id: 5,
    name: 'Gurun',
    stepMs: 350,
    leadInst: 'ney',
    counterInst: 'oud',
    padInst: 'strings',
    bassInst: 'horn',
    leadGain: 0.13,
    counterGain: 0.12,
    padGain: 0.065,
    bassGain: 0.095,
    percGain: 0.075,
    reverbSend: 0.35,
    ambientBreezeGain: 0.015,
    // D Hijaz: D, Eb, Fs, G, A, Bb, Cs, D
    lead: [
      N.D5, 0, N.Eb5, N.Fs5, N.G5, 0, N.Fs5, N.Eb5,
      N.D5, 0, N.Cs5, N.Bb4, N.A4, 0, 0, 0,
      N.A4, N.Bb4, N.Cs5, N.D5, N.Eb5, 0, N.Fs5, N.A5,
      N.G5, N.Fs5, N.Eb5, N.D5, N.Cs5, N.Eb5, N.D5, 0,
    ],
    counter: [
      N.D4, N.A4, N.Fs4, N.A4, N.Eb4, N.G4, N.Eb4, N.A4,
      N.D4, N.Fs4, N.A4, N.D5, N.A3, N.E4, N.A4, 0,
      N.D4, N.Bb4, N.G4, N.Bb4, N.D4, N.Fs4, N.A4, N.D5,
      N.Eb4, N.G4, N.Fs4, N.Eb4, N.D4, N.A3, N.D4, 0,
    ],
    padChords: [
      [N.D3, N.A3, N.Fs4], null, null, null, [N.Eb3, N.G3, N.Bb3], null, null, null,
      [N.D3, N.Fs3, N.A3], null, null, null, [N.A2, N.E3, N.A3], null, null, null,
      [N.G3, N.Bb3, N.D4], null, null, null, [N.D3, N.Fs3, N.A3], null, null, null,
      [N.Eb3, N.G3, N.Bb3], null, [N.Cs3, N.A3], null, [N.D3, N.A3], null, null, null,
    ],
    bass: [
      N.D2, 0, 0, N.A2, N.Eb2, 0, 0, N.Bb2,
      N.D2, 0, 0, N.A2, N.A2, 0, 0, 0,
      N.G2, 0, 0, N.D3, N.D2, 0, 0, N.A2,
      N.Eb2, 0, N.Cs2, 0, N.D2, 0, N.A2, 0,
    ],
    perc: [
      'darbuka_doum', 'none', 'darbuka_tek', 'darbuka_tek', 'darbuka_doum', 'none', 'darbuka_tek', 'none',
      'darbuka_doum', 'none', 'darbuka_tek', 'darbuka_tek', 'darbuka_doum', 'darbuka_tek', 'none', 'none',
      'darbuka_doum', 'none', 'darbuka_tek', 'darbuka_tek', 'darbuka_doum', 'none', 'darbuka_tek', 'darbuka_tek',
      'darbuka_doum', 'darbuka_tek', 'darbuka_doum', 'darbuka_tek', 'darbuka_doum', 'none', 'darbuka_tek', 'none',
    ],
  },

  // 6. Blood Moon (Blue Moon — Kutukan Bulan Merah) — Gothic Horror Fantasy (violin, dark piano, cathedral organ)
  6: {
    id: 6,
    name: 'Blood Moon',
    stepMs: 320,
    leadInst: 'violin',
    counterInst: 'piano',
    padInst: 'organ',
    bassInst: 'organ',
    leadGain: 0.13,
    counterGain: 0.11,
    padGain: 0.08,
    bassGain: 0.11,
    percGain: 0.06,
    reverbSend: 0.44,
    ambientBreezeGain: 0.01,
    // A Harmonic Minor (A, B, C, D, E, F, Gs, A)
    lead: [
      N.A4, 0, N.C5, N.B4, N.A4, 0, N.Gs4, N.A4,
      N.E5, 0, N.F5, N.E5, N.D5, N.C5, N.B4, 0,
      N.C5, 0, N.D5, N.C5, N.B4, 0, N.Gs4, N.E4,
      N.F4, N.E4, N.D4, N.Gs4, N.A4, 0, 0, 0,
    ],
    counter: [
      N.A3, N.E4, N.A4, N.C5, N.E4, N.C5, N.A4, N.E4,
      N.F3, N.C4, N.F4, N.A4, N.E3, N.B3, N.Gs4, N.E4,
      N.D3, N.A3, N.D4, N.F4, N.E3, N.B3, N.E4, N.Gs4,
      N.F3, N.C4, N.E3, N.Gs4, N.A3, N.E4, N.A4, 0,
    ],
    padChords: [
      [N.A2, N.E3, N.A3, N.C4], null, null, null, null, null, null, null,
      [N.F2, N.C3, N.F3, N.A3], null, null, null, [N.E2, N.B2, N.E3, N.Gs3], null, null, null,
      [N.D3, N.F3, N.A3], null, null, null, [N.E3, N.Gs3, N.B3], null, null, null,
      [N.F3, N.A3, N.C4], null, [N.E3, N.Gs3, N.B3], null, [N.A2, N.E3, N.A3, N.C4], null, null, null,
    ],
    bass: [
      N.A2, 0, 0, 0, N.E2, 0, 0, 0,
      N.F2, 0, 0, 0, N.E2, 0, 0, 0,
      N.D2, 0, 0, 0, N.E2, 0, 0, 0,
      N.F2, 0, N.E2, 0, N.A2, 0, 0, 0,
    ],
    perc: [
      'timpani', 'none', 'none', 'none', 'none', 'none', 'soft_drum', 'none',
      'timpani', 'none', 'none', 'none', 'soft_drum', 'none', 'none', 'none',
      'timpani', 'none', 'none', 'none', 'soft_drum', 'none', 'none', 'none',
      'timpani', 'none', 'soft_drum', 'none', 'timpani', 'none', 'none', 'none',
    ],
  },

  // 7. Pulau Salju (Musim Dingin) — Cold atmospheric winter adventure (celesta, winter flute, strings)
  7: {
    id: 7,
    name: 'Pulau Salju',
    stepMs: 325,
    leadInst: 'flute',
    counterInst: 'celesta',
    padInst: 'strings',
    bassInst: 'horn',
    leadGain: 0.12,
    counterGain: 0.105,
    padGain: 0.08,
    bassGain: 0.09,
    percGain: 0.045,
    reverbSend: 0.45,
    ambientBreezeGain: 0.015,
    lead: [
      N.Fs5, 0, N.E5, N.D5, N.B4, 0, N.D5, N.E5,
      N.Fs5, 0, N.A5, N.Fs5, N.E5, 0, 0, 0,
      N.D5, 0, N.E5, N.Fs5, N.G5, 0, N.Fs5, N.E5,
      N.D5, N.Cs5, N.B4, N.A4, N.B4, 0, 0, 0,
    ],
    counter: [
      N.B4, N.Fs5, N.D5, N.Fs5, N.G4, N.D5, N.B4, N.D5,
      N.D4, N.A4, N.Fs5, N.A4, N.A4, N.E5, N.Cs5, N.E5,
      N.B4, N.Fs5, N.D5, N.Fs5, N.G4, N.D5, N.B5, N.D5,
      N.E4, N.B4, N.Fs4, N.Cs5, N.B4, N.Fs5, N.B5, 0,
    ],
    padChords: [
      [N.B3, N.D4, N.Fs4], null, null, null, [N.G3, N.B3, N.D4], null, null, null,
      [N.D3, N.Fs3, N.A3], null, null, null, [N.A3, N.Cs4, N.E4], null, null, null,
      [N.B3, N.D4, N.Fs4], null, null, null, [N.G3, N.B3, N.D4], null, null, null,
      [N.E3, N.G3, N.B3], null, [N.Fs3, N.Bb3, N.Cs4], null, [N.B3, N.D4, N.Fs4], null, null, null,
    ],
    bass: [
      N.B2, 0, 0, 0, N.G2, 0, 0, 0,
      N.D2, 0, 0, 0, N.A2, 0, 0, 0,
      N.B2, 0, 0, 0, N.G2, 0, 0, 0,
      N.E2, 0, N.Fs2, 0, N.B2, 0, 0, 0,
    ],
    perc: [
      'sleigh', 'none', 'none', 'none', 'sleigh', 'none', 'none', 'none',
      'sleigh', 'none', 'none', 'sleigh', 'none', 'none', 'none', 'none',
      'sleigh', 'none', 'none', 'none', 'sleigh', 'none', 'none', 'none',
      'sleigh', 'none', 'sleigh', 'none', 'sleigh', 'none', 'none', 'none',
    ],
  },

  // 8. Hutan Senja (Musim Gugur — Hutan Senja) — Fantasy Forest flute & piano + subtle nature twilight breeze
  8: {
    id: 8,
    name: 'Hutan Senja',
    stepMs: 355,
    leadInst: 'flute',
    counterInst: 'piano',
    padInst: 'strings',
    bassInst: 'horn',
    leadGain: 0.13,
    counterGain: 0.105,
    padGain: 0.065,
    bassGain: 0.09,
    percGain: 0.03,
    reverbSend: 0.42,
    ambientBreezeGain: 0.024,
    // D Dorian / Sunset Forest
    lead: [
      N.A4, 0, N.G4, N.F4, N.E4, 0, N.D4, N.F4,
      N.G4, 0, N.A4, N.C5, N.A4, 0, 0, 0,
      N.D5, 0, N.C5, N.A4, N.G4, 0, N.F4, N.E4,
      N.F4, N.G4, N.A4, N.E4, N.D4, 0, 0, 0,
    ],
    counter: [
      N.D4, N.A4, N.F4, N.C5, N.C4, N.G4, N.E4, N.A4,
      N.Bb3, N.F4, N.D4, N.A4, N.A3, N.E4, N.A4, N.C5,
      N.G3, N.D4, N.Bb4, N.D4, N.C4, N.G4, N.E4, N.G4,
      N.Bb3, N.F4, N.A3, N.E4, N.D4, N.A4, N.F4, 0,
    ],
    padChords: [
      [N.D3, N.F3, N.A3, N.C4], null, null, null, [N.C3, N.E3, N.G3, N.A3], null, null, null,
      [N.Bb2, N.D3, N.F3, N.A3], null, null, null, [N.A2, N.E3, N.G3], null, null, null,
      [N.G3, N.Bb3, N.D4], null, null, null, [N.C3, N.E3, N.G3], null, null, null,
      [N.Bb2, N.D3, N.F3], null, [N.A2, N.E3, N.A3], null, [N.D3, N.F3, N.A3], null, null, null,
    ],
    bass: [
      N.D2, 0, 0, 0, N.C2, 0, 0, 0,
      N.Bb2, 0, 0, 0, N.A2, 0, 0, 0,
      N.G2, 0, 0, 0, N.C2, 0, 0, 0,
      N.Bb2, 0, N.A2, 0, N.D2, 0, 0, 0,
    ],
    perc: [
      'none', 'none', 'shaker', 'none', 'none', 'none', 'shaker', 'none',
      'none', 'none', 'shaker', 'none', 'none', 'none', 'none', 'none',
      'none', 'none', 'shaker', 'none', 'none', 'none', 'shaker', 'none',
      'none', 'none', 'shaker', 'none', 'soft_drum', 'none', 'none', 'none',
    ],
  },

  // 9. Hutan Aurora (Hutan Aurora) — Luminous mystical northern aurora pad & harp
  9: {
    id: 9,
    name: 'Hutan Aurora',
    stepMs: 350,
    leadInst: 'flute',
    counterInst: 'harp',
    padInst: 'strings',
    bassInst: 'organ',
    leadGain: 0.125,
    counterGain: 0.10,
    padGain: 0.085,
    bassGain: 0.095,
    percGain: 0.035,
    reverbSend: 0.48,
    ambientBreezeGain: 0.016,
    lead: [
      N.Gs4, 0, N.B4, N.Cs5, N.E5, 0, N.Eb5, N.Cs5,
      N.B4, 0, N.Gs4, N.Fs4, N.E4, 0, 0, 0,
      N.Cs5, 0, N.E5, N.Fs5, N.Gs5, 0, N.Fs5, N.E5,
      N.Cs5, N.B4, N.Gs4, N.Fs4, N.Gs4, 0, 0, 0,
    ],
    counter: [
      N.Cs4, N.Gs4, N.E5, N.Gs4, N.A3, N.E4, N.Cs5, N.E4,
      N.E4, N.B4, N.Gs5, N.B4, N.B3, N.Fs4, N.Eb5, N.Fs4,
      N.Cs4, N.Gs4, N.E5, N.Gs4, N.A3, N.E4, N.Cs5, N.E4,
      N.Fs3, N.Cs4, N.Gs3, N.Eb4, N.Cs4, N.Gs4, N.Cs5, 0,
    ],
    padChords: [
      [N.Cs3, N.E3, N.Gs3], null, null, null, [N.A2, N.Cs3, N.E3], null, null, null,
      [N.E3, N.Gs3, N.B3], null, null, null, [N.B2, N.Eb3, N.Fs3], null, null, null,
      [N.Cs3, N.E3, N.Gs3], null, null, null, [N.A2, N.Cs3, N.E3], null, null, null,
      [N.Fs3, N.A3, N.Cs4], null, [N.Gs3, N.B3, N.Eb4], null, [N.Cs3, N.E3, N.Gs3], null, null, null,
    ],
    bass: [
      N.Cs2, 0, 0, 0, N.A2, 0, 0, 0,
      N.E2, 0, 0, 0, N.B2, 0, 0, 0,
      N.Cs2, 0, 0, 0, N.A2, 0, 0, 0,
      N.Fs2, 0, N.Gs2, 0, N.Cs2, 0, 0, 0,
    ],
    perc: [
      'sleigh', 'none', 'none', 'none', 'none', 'none', 'soft_drum', 'none',
      'sleigh', 'none', 'none', 'none', 'none', 'none', 'none', 'none',
      'sleigh', 'none', 'none', 'none', 'none', 'none', 'soft_drum', 'none',
      'sleigh', 'none', 'none', 'none', 'soft_drum', 'none', 'none', 'none',
    ],
  },

  // 10. Dragon Realm — Epic Fantasy Orchestra, dramatic percussion, heroic dragon battle majesty
  10: {
    id: 10,
    name: 'Dragon Realm',
    stepMs: 238,
    leadInst: 'horn',
    counterInst: 'violin',
    padInst: 'organ',
    bassInst: 'organ',
    leadGain: 0.145,
    counterGain: 0.10,
    padGain: 0.085,
    bassGain: 0.125,
    percGain: 0.12,
    reverbSend: 0.34,
    ambientBreezeGain: 0,
    lead: [
      N.E4, 0, N.B4, N.E5, N.D5, 0, N.B4, N.G4,
      N.A4, 0, N.B4, N.D5, N.E5, 0, N.Fs5, 0,
      N.G5, 0, N.Fs5, N.E5, N.D5, 0, N.B4, N.A4,
      N.G4, N.A4, N.B4, N.D5, N.E5, 0, 0, 0,
    ],
    counter: [
      N.E4, N.B4, N.E4, N.B4, N.G4, N.D5, N.G4, N.D5,
      N.C4, N.G4, N.C4, N.G4, N.D4, N.A4, N.D4, N.A4,
      N.E4, N.B4, N.E4, N.B4, N.C4, N.G4, N.D4, N.A4,
      N.A3, N.E4, N.B3, N.Fs4, N.E4, N.B4, N.E5, 0,
    ],
    padChords: [
      [N.E3, N.B3, N.E4], null, null, null, [N.G3, N.B3, N.D4], null, null, null,
      [N.C3, N.G3, N.C4], null, null, null, [N.D3, N.A3, N.D4], null, null, null,
      [N.E3, N.B3, N.E4], null, null, null, [N.C3, N.G3, N.C4], null, [N.D3, N.A3, N.D4], null,
      [N.A2, N.E3, N.A3], null, [N.B2, N.Fs3, N.B3], null, [N.E3, N.B3, N.E4], null, null, null,
    ],
    bass: [
      N.E2, 0, N.E2, N.E2, N.G2, 0, N.G2, 0,
      N.C2, 0, N.C2, N.C2, N.D2, 0, N.D2, 0,
      N.E2, 0, N.E2, N.E2, N.C2, 0, N.D2, 0,
      N.A2, 0, N.B2, 0, N.E2, 0, N.E2, 0,
    ],
    perc: [
      'taiko', 'none', 'snare', 'none', 'timpani', 'none', 'snare', 'taiko',
      'taiko', 'none', 'snare', 'none', 'timpani', 'snare', 'snare', 'none',
      'taiko', 'none', 'snare', 'none', 'timpani', 'none', 'taiko', 'snare',
      'taiko', 'snare', 'taiko', 'snare', 'taiko', 'none', 'timpani', 'none',
    ],
  },
};

export function getLevelMusicComposition(levelNumber: number): LevelMusicComposition {
  return COMPOSITIONS[levelNumber] || COMPOSITIONS[1];
}

export class LevelMusicEngine {
  private schedulerTimer: number | null = null;
  private sessionId = 0;
  private currentLevel = 1;
  private stepIndex = 0;
  private nextStepTime = 0;

  private trackGain: GainNode | null = null;
  private reverbInput: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;
  private ambientLfo: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;

  public isPlaying(): boolean {
    return this.schedulerTimer !== null;
  }

  public getCurrentLevel(): number {
    return this.currentLevel;
  }

  public start(ctx: AudioContext, outputNode: AudioNode, levelNumber: number) {
    // Always cleanly tear down any active track first so two tracks never overlap
    this.stop(ctx);

    const comp = getLevelMusicComposition(levelNumber);
    this.currentLevel = levelNumber;
    this.stepIndex = 0;
    this.sessionId += 1;
    const mySession = this.sessionId;

    // Isolated per-track bus with comfortable background volume so SFX remain crystal clear
    const trackGain = ctx.createGain();
    trackGain.gain.setValueAtTime(0.001, ctx.currentTime);
    trackGain.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.18);
    trackGain.connect(outputNode);
    this.trackGain = trackGain;

    // Stereo-feel musical delay feedback network inside trackGain (dies cleanly with trackGain)
    const reverbInput = ctx.createGain();
    reverbInput.gain.setValueAtTime(comp.reverbSend, ctx.currentTime);

    const delayA = ctx.createDelay(1.0);
    delayA.delayTime.setValueAtTime(0.24, ctx.currentTime);
    const delayB = ctx.createDelay(1.0);
    delayB.delayTime.setValueAtTime(0.37, ctx.currentTime);

    const dampFilter = ctx.createBiquadFilter();
    dampFilter.type = 'lowpass';
    dampFilter.frequency.setValueAtTime(2200, ctx.currentTime);

    const feedbackA = ctx.createGain();
    feedbackA.gain.setValueAtTime(0.28, ctx.currentTime);
    const feedbackB = ctx.createGain();
    feedbackB.gain.setValueAtTime(0.22, ctx.currentTime);

    reverbInput.connect(delayA);
    reverbInput.connect(delayB);
    delayA.connect(dampFilter);
    delayB.connect(dampFilter);
    dampFilter.connect(trackGain);
    delayA.connect(feedbackA);
    feedbackA.connect(delayB);
    delayB.connect(feedbackB);
    feedbackB.connect(delayA);
    this.reverbInput = reverbInput;

    // Gentle nature atmosphere (e.g., Hutan Senja twilight breeze, Gurun desert air, Pulau Salju wind)
    if (comp.ambientBreezeGain > 0) {
      this.startAmbientBreeze(ctx, trackGain, comp.ambientBreezeGain, levelNumber);
    }

    this.nextStepTime = ctx.currentTime + 0.04;
    const stepSec = comp.stepMs / 1000;

    const scheduleTick = () => {
      if (this.sessionId !== mySession || !this.trackGain || ctx.state === 'suspended') {
        return;
      }
      if (this.nextStepTime < ctx.currentTime - 0.1) {
        this.nextStepTime = ctx.currentTime + 0.02;
      }
      const lookaheadEnd = ctx.currentTime + 0.14;
      while (this.nextStepTime < lookaheadEnd) {
        this.scheduleStep(ctx, comp, this.stepIndex, this.nextStepTime, stepSec);
        this.nextStepTime += stepSec;
        this.stepIndex = (this.stepIndex + 1) % comp.lead.length;
      }
    };

    scheduleTick();
    if (typeof window !== 'undefined') {
      this.schedulerTimer = window.setInterval(scheduleTick, 45);
    }
  }

  public stop(ctx?: AudioContext | null) {
    this.sessionId += 1;
    if (this.schedulerTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (this.ambientSource) {
      try {
        this.ambientSource.stop();
        this.ambientSource.disconnect();
      } catch {
        // ignore already stopped
      }
      this.ambientSource = null;
    }
    if (this.ambientLfo) {
      try {
        this.ambientLfo.stop();
        this.ambientLfo.disconnect();
      } catch {
        // ignore already stopped
      }
      this.ambientLfo = null;
    }
    if (this.ambientGain) {
      try {
        this.ambientGain.disconnect();
      } catch {
        // ignore
      }
      this.ambientGain = null;
    }

    const oldTrack = this.trackGain;
    const oldReverb = this.reverbInput;
    this.trackGain = null;
    this.reverbInput = null;

    if (oldTrack && ctx) {
      try {
        const now = ctx.currentTime;
        oldTrack.gain.cancelScheduledValues(now);
        oldTrack.gain.setValueAtTime(Math.max(0.0001, oldTrack.gain.value), now);
        oldTrack.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        window.setTimeout(() => {
          try {
            oldReverb?.disconnect();
            oldTrack.disconnect();
          } catch {
            // ignore
          }
        }, 95);
      } catch {
        try {
          oldTrack.disconnect();
        } catch {
          // ignore
        }
      }
    } else if (oldTrack) {
      try {
        oldReverb?.disconnect();
        oldTrack.disconnect();
      } catch {
        // ignore
      }
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      // Soft pink/brownish noise for natural wind & soft brushes
      lastOut = (lastOut + 0.04 * white) / 1.04;
      data[i] = lastOut * 3.2;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private startAmbientBreeze(
    ctx: AudioContext,
    trackGain: GainNode,
    gainAmount: number,
    levelNumber: number
  ) {
    try {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(levelNumber === 7 ? 760 : 420, ctx.currentTime);
      filter.Q.setValueAtTime(1.6, ctx.currentTime);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
      lfoGain.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainAmount, ctx.currentTime);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(trackGain);

      src.start(ctx.currentTime);
      lfo.start(ctx.currentTime);

      this.ambientSource = src;
      this.ambientLfo = lfo;
      this.ambientGain = gain;
    } catch {
      // ignore if audio context not ready
    }
  }

  private scheduleStep(
    ctx: AudioContext,
    comp: LevelMusicComposition,
    step: number,
    time: number,
    stepSec: number
  ) {
    if (!this.trackGain) return;

    const leadFreq = comp.lead[step];
    if (leadFreq > 0) {
      const dur = stepSec * (comp.lead[(step + 1) % comp.lead.length] === 0 ? 1.85 : 0.92);
      this.triggerInstrument(ctx, comp.leadInst, leadFreq, time, dur, comp.leadGain, true);
    }

    const counterFreq = comp.counter[step];
    if (counterFreq > 0) {
      this.triggerInstrument(
        ctx,
        comp.counterInst,
        counterFreq,
        time,
        stepSec * 0.95,
        comp.counterGain,
        true
      );
    }

    const chord = comp.padChords[step];
    if (chord && chord.length > 0) {
      const chordDur = stepSec * 3.8;
      chord.forEach((f) => {
        this.triggerInstrument(
          ctx,
          comp.padInst,
          f,
          time,
          chordDur,
          comp.padGain / Math.max(1.8, chord.length * 0.72),
          false
        );
      });
    }

    const bassFreq = comp.bass[step];
    if (bassFreq > 0) {
      const bassDur = stepSec * (comp.bass[(step + 1) % comp.bass.length] === 0 ? 1.75 : 0.85);
      this.triggerInstrument(ctx, comp.bassInst, bassFreq, time, bassDur, comp.bassGain, false);
    }

    const percKind = comp.perc[step];
    if (percKind && percKind !== 'none') {
      this.triggerPercussion(ctx, percKind, time, comp.percGain);
    }
  }

  private triggerInstrument(
    ctx: AudioContext,
    inst: MusicInstrument,
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    sendToReverb: boolean
  ) {
    if (!this.trackGain || freq <= 0) return;

    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';

    const osc1 = ctx.createOscillator();
    let osc2: OscillatorNode | null = null;
    let lfo: OscillatorNode | null = null;

    let attack = 0.02;
    let stopDelay = 0.06;

    switch (inst) {
      case 'flute':
      case 'ney': {
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        const harmGain = ctx.createGain();
        harmGain.gain.setValueAtTime(inst === 'ney' ? 0.18 : 0.1, startTime);
        osc2.connect(harmGain);
        harmGain.connect(filter);

        // Subtle breath/expressive vibrato
        lfo = ctx.createOscillator();
        const vibGain = ctx.createGain();
        lfo.frequency.setValueAtTime(inst === 'ney' ? 5.6 : 4.8, startTime);
        vibGain.gain.setValueAtTime(0.1, startTime);
        vibGain.gain.linearRampToValueAtTime(freq * 0.008, startTime + Math.min(0.16, duration * 0.45));
        lfo.connect(vibGain);
        vibGain.connect(osc1.frequency);

        filter.frequency.setValueAtTime(inst === 'ney' ? 2400 : 2900, startTime);
        attack = 0.045;
        stopDelay = 0.09;
        break;
      }

      case 'violin': {
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(freq * 1.0035, startTime);
        osc2.connect(filter);

        lfo = ctx.createOscillator();
        const vibGain = ctx.createGain();
        lfo.frequency.setValueAtTime(5.4, startTime);
        vibGain.gain.setValueAtTime(freq * 0.006, startTime);
        lfo.connect(vibGain);
        vibGain.connect(osc1.frequency);

        filter.frequency.setValueAtTime(1450, startTime);
        filter.frequency.linearRampToValueAtTime(2100, startTime + duration * 0.5);
        attack = 0.075;
        stopDelay = 0.12;
        break;
      }

      case 'strings': {
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 0.997, startTime);
        osc2.connect(filter);
        filter.frequency.setValueAtTime(980, startTime);
        attack = Math.min(0.28, duration * 0.35);
        stopDelay = 0.22;
        break;
      }

      case 'piano': {
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        const harmGain = ctx.createGain();
        harmGain.gain.setValueAtTime(0.28, startTime);
        osc2.connect(harmGain);
        harmGain.connect(filter);
        filter.frequency.setValueAtTime(3400, startTime);
        filter.frequency.exponentialRampToValueAtTime(900, startTime + duration);
        attack = 0.008;
        stopDelay = 0.14;
        break;
      }

      case 'harp':
      case 'oud': {
        osc1.type = inst === 'oud' ? 'sawtooth' : 'triangle';
        osc1.frequency.setValueAtTime(freq, startTime);
        if (inst === 'oud') {
          osc2 = ctx.createOscillator();
          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(freq * 2, startTime);
          const g2 = ctx.createGain();
          g2.gain.setValueAtTime(0.2, startTime);
          osc2.connect(g2);
          g2.connect(filter);
        }
        filter.frequency.setValueAtTime(inst === 'oud' ? 2300 : 2800, startTime);
        filter.frequency.exponentialRampToValueAtTime(650, startTime + duration);
        attack = 0.006;
        stopDelay = 0.12;
        break;
      }

      case 'celesta':
      case 'bell': {
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * (inst === 'bell' ? 2.756 : 3.0), startTime);
        const overtoneGain = ctx.createGain();
        overtoneGain.gain.setValueAtTime(0.22, startTime);
        overtoneGain.gain.exponentialRampToValueAtTime(0.01, startTime + duration * 0.6);
        osc2.connect(overtoneGain);
        overtoneGain.connect(filter);
        filter.frequency.setValueAtTime(4800, startTime);
        attack = 0.005;
        stopDelay = 0.16;
        break;
      }

      case 'marimba': {
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(freq * 4, startTime);
        const mGain = ctx.createGain();
        mGain.gain.setValueAtTime(0.16, startTime);
        mGain.gain.exponentialRampToValueAtTime(0.005, startTime + 0.05);
        osc2.connect(mGain);
        mGain.connect(filter);
        filter.frequency.setValueAtTime(2200, startTime);
        attack = 0.005;
        stopDelay = 0.06;
        break;
      }

      case 'horn': {
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(freq, startTime);
        filter.frequency.setValueAtTime(480, startTime);
        filter.frequency.linearRampToValueAtTime(1350, startTime + Math.min(0.12, duration * 0.4));
        attack = 0.035;
        stopDelay = 0.08;
        break;
      }

      case 'bassoon': {
        osc1.type = 'sawtooth';
        osc1.frequency.setValueAtTime(freq, startTime);
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(Math.max(420, freq * 1.8), startTime);
        filter.Q.setValueAtTime(1.4, startTime);
        attack = 0.035;
        stopDelay = 0.08;
        break;
      }

      case 'organ': {
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, startTime);
        osc2 = ctx.createOscillator();
        osc2.type = 'sawtooth';
        osc2.frequency.setValueAtTime(freq * 0.5, startTime);
        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.32, startTime);
        osc2.connect(subGain);
        subGain.connect(filter);
        filter.frequency.setValueAtTime(920, startTime);
        attack = 0.04;
        stopDelay = 0.12;
        break;
      }
    }

    osc1.connect(filter);
    filter.connect(env);
    env.connect(this.trackGain);
    if (sendToReverb && this.reverbInput) {
      env.connect(this.reverbInput);
    }

    const endTime = startTime + duration + stopDelay;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    if (inst === 'piano' || inst === 'harp' || inst === 'oud' || inst === 'celesta' || inst === 'marimba' || inst === 'bell') {
      env.gain.exponentialRampToValueAtTime(0.0002, endTime);
    } else {
      env.gain.setValueAtTime(peakGain * 0.88, startTime + Math.max(attack, duration * 0.72));
      env.gain.exponentialRampToValueAtTime(0.0002, endTime);
    }

    osc1.start(startTime);
    osc1.stop(endTime + 0.02);
    if (osc2) {
      osc2.start(startTime);
      osc2.stop(endTime + 0.02);
    }
    if (lfo) {
      lfo.start(startTime);
      lfo.stop(endTime + 0.02);
    }
  }

  private triggerPercussion(
    ctx: AudioContext,
    kind: PercussionKind,
    startTime: number,
    baseGain: number
  ) {
    if (!this.trackGain) return;

    if (kind === 'timpani' || kind === 'taiko' || kind === 'soft_drum' || kind === 'darbuka_doum') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const startFreq =
        kind === 'taiko' ? 128 : kind === 'timpani' ? 115 : kind === 'darbuka_doum' ? 142 : 108;
      const endFreq = kind === 'taiko' ? 48 : kind === 'darbuka_doum' ? 68 : 54;
      const dur = kind === 'timpani' || kind === 'taiko' ? 0.32 : 0.18;

      osc.frequency.setValueAtTime(startFreq, startTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + dur);

      gain.gain.setValueAtTime(baseGain * (kind === 'taiko' ? 1.35 : 1.0), startTime);
      gain.gain.exponentialRampToValueAtTime(0.0002, startTime + dur);

      osc.connect(gain);
      gain.connect(this.trackGain);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
      return;
    }

    // Noise-based percussion: shaker, snare, darbuka_tek, sleigh
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    let dur = 0.08;
    if (kind === 'sleigh') {
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(3600, startTime);
      gain.gain.setValueAtTime(baseGain * 0.65, startTime);
      dur = 0.11;
    } else if (kind === 'darbuka_tek') {
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1450, startTime);
      filter.Q.setValueAtTime(2.6, startTime);
      gain.gain.setValueAtTime(baseGain * 0.85, startTime);
      dur = 0.075;
    } else if (kind === 'snare') {
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1800, startTime);
      filter.Q.setValueAtTime(0.9, startTime);
      gain.gain.setValueAtTime(baseGain * 0.72, startTime);
      dur = 0.12;
    } else {
      // shaker
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(2400, startTime);
      gain.gain.setValueAtTime(baseGain * 0.42, startTime);
      dur = 0.065;
    }

    gain.gain.exponentialRampToValueAtTime(0.0002, startTime + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.trackGain);
    src.start(startTime);
    src.stop(startTime + dur + 0.02);
  }
}
