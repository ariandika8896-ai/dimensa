import { GameSettings } from '../types/game';
import { LevelMusicEngine } from './levelMusicEngine';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicEngine = new LevelMusicEngine();
  private isInGameplay = false;
  private activeLevelTheme = 1;
  private settings: GameSettings = {
    musicEnabled: true,
    musicUserSet: false,
    sfxEnabled: true,
    volume: 65,
    muted: false,
    animationsEnabled: true,
  };

  private computeMasterGain(): number {
    if (this.settings.muted || this.settings.volume <= 0) return 0;
    return Math.max(0, Math.min(1, this.settings.volume / 100));
  }

  private syncMasterGainNode() {
    if (!this.ctx || !this.masterGain) return;
    const target = this.computeMasterGain();
    try {
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.015);
    } catch {
      this.masterGain.gain.value = target;
    }
  }

  private getOutputNode(ctx: AudioContext): AudioNode {
    if (!this.masterGain) {
      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.computeMasterGain(), ctx.currentTime);
      this.masterGain.connect(ctx.destination);
    }
    return this.masterGain;
  }

  public updateSettings(next: GameSettings) {
    this.settings = { ...next };
    this.syncMasterGainNode();

    const canPlayMusic =
      this.isInGameplay && next.musicEnabled && !next.muted && next.volume > 0;
    if (!canPlayMusic) {
      this.stopBackgroundMusic();
    } else if (!this.musicEngine.isPlaying()) {
      this.startBackgroundMusic();
    }
  }

  public setGameplayMusicContext(inGameplay: boolean, levelNumber = 1) {
    const levelChanged = this.activeLevelTheme !== levelNumber;
    const enteringGameplay = !this.isInGameplay && inGameplay;
    this.isInGameplay = inGameplay;
    this.activeLevelTheme = levelNumber;

    const canPlayMusic =
      inGameplay && this.settings.musicEnabled && !this.settings.muted && this.settings.volume > 0;

    if (!canPlayMusic) {
      this.stopBackgroundMusic();
      return;
    }

    if (
      enteringGameplay ||
      levelChanged ||
      !this.musicEngine.isPlaying() ||
      this.musicEngine.getCurrentLevel() !== levelNumber
    ) {
      this.startBackgroundMusic();
    }
  }

  public ensureGameplayMusicActive() {
    if (
      this.isInGameplay &&
      this.settings.musicEnabled &&
      !this.settings.muted &&
      this.settings.volume > 0 &&
      (!this.musicEngine.isPlaying() || this.musicEngine.getCurrentLevel() !== this.activeLevelTheme)
    ) {
      this.startBackgroundMusic();
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(this.computeMasterGain(), this.ctx.currentTime);
          this.masterGain.connect(this.ctx.destination);
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public unlock() {
    this.getContext();
  }

  private canPlaySfx(): boolean {
    return this.settings.sfxEnabled && !this.settings.muted && this.settings.volume > 0;
  }

  private getGainLevel(base: number): number {
    return Math.max(0, Math.min(1, base));
  }

  public playClick() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(680, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(this.getGainLevel(0.08), ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start();
      osc.stop(ctx.currentTime + 0.065);
    } catch {
      // Ignore WebAudio playback restrictions so UI clicks never fail
    }
  }

  public playCorrect() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.055;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.12), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.19);
    });
  }

  public playWrong() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [280, 220];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.1;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.07), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.15);
    });
  }

  public playJump() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);

    gain.gain.setValueAtTime(this.getGainLevel(0.1), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playCoin() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [987.77, 1318.51]; // B5 -> E6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.055;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.12), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.17);
    });
  }

  public playBlockHit() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [330, 493.88, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.04;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.13), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.15);
    });
  }

  public playGateOpen() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.14), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  public playHurt() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [320, 210, 145];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.065;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.11), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.15);
    });
  }

  public playWoodCrack() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const freqs = [190, 125, 88];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.03;
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(55, start + 0.09);
      gain.gain.setValueAtTime(this.getGainLevel(0.09), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.1);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.11);
    });
  }

  public playArrowShoot() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.11);
    gain.gain.setValueAtTime(this.getGainLevel(0.08), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.13);
  }

  public playAcidSplash() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [380, 260, 480];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.045;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(140, start + 0.12);
      gain.gain.setValueAtTime(this.getGainLevel(0.09), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.13);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.14);
    });
  }

  public playVolcanoErupt() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const freqs = [135, 96, 68];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.055;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(42, start + 0.22);
      gain.gain.setValueAtTime(this.getGainLevel(0.085), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.25);
    });
  }

  public playSandstormWarning() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [440, 587.33, 440, 587.33];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.12;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.11), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.11);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.12);
    });
  }

  public playSandstormGust() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(95, now + 0.45);
    gain.gain.setValueAtTime(this.getGainLevel(0.06), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.52);
  }

  public playIceCrack() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [1120, 840, 1340];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.025;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(420, start + 0.06);
      gain.gain.setValueAtTime(this.getGainLevel(0.08), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.07);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.075);
    });
  }

  public playIceShatter() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [1480, 960, 620, 410];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.028;
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(180, start + 0.09);
      gain.gain.setValueAtTime(this.getGainLevel(0.075), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.1);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.11);
    });
  }

  public playCrystalFall() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [1180, 1560];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.03;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(640, start + 0.11);
      gain.gain.setValueAtTime(this.getGainLevel(0.065), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.13);
    });
  }

  public playDragonOrb() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(290, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);
    gain.gain.setValueAtTime(this.getGainLevel(0.085), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.23);
  }

  public playSpectralCast() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.22);
    gain.gain.setValueAtTime(this.getGainLevel(0.095), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playPhoenixWind() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(185, now + 0.22);
    gain.gain.setValueAtTime(this.getGainLevel(0.095), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playDragonBreath() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freqs = [150, 112, 84];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.05;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.linearRampToValueAtTime(58, start + 0.28);
      gain.gain.setValueAtTime(this.getGainLevel(0.075), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.32);
    });
  }

  public playCheckpoint() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [587.33, 739.99, 880]; // D5 -> F#5 -> A5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.06;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.11), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.23);
    });
  }

  public playNpcTalk() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [440, 523.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.055;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.08), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.13);
    });
  }

  public playFlagRise() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.085;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.13), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  public playFlagVictory() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const melody = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    melody.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.095;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.15), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.34);
    });
  }

  public playLevelUp() {
    if (!this.canPlaySfx()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const fanfare = [440, 554.37, 659.25, 880];
    fanfare.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.09;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(this.getGainLevel(0.14), start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
      osc.connect(gain);
      gain.connect(this.getOutputNode(ctx));
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }

  public startBackgroundMusic() {
    if (
      typeof window === 'undefined' ||
      !this.isInGameplay ||
      !this.settings.musicEnabled ||
      this.settings.muted ||
      this.settings.volume <= 0
    ) {
      return;
    }
    const ctx = this.getContext();
    if (!ctx) return;
    const output = this.getOutputNode(ctx);
    this.musicEngine.start(ctx, output, this.activeLevelTheme);
  }

  public stopBackgroundMusic() {
    this.musicEngine.stop(this.ctx);
  }
}

export const soundEngine = new SoundEngine();
