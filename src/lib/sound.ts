// Pure WebAudio studio sound engine for the portfolio — zero external audio
// downloads, instant load, mobile-safe AudioContext unlock, DynamicsCompressor
// mastering so it sounds loud, warm & clear on phone and laptop speakers,
// auto-pauses when the tab is hidden, and strictly OFF by default.

class StudioSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private chordTimer: ReturnType<typeof setInterval> | null = null;
  private melodyTimer: ReturnType<typeof setInterval> | null = null;
  private activeNodes: OscillatorNode[] = [];
  private enabled = false;
  private lastHoverAt = 0;
  private chordIndex = 0;
  private noteStep = 0;

  // Mid-register warm studio voicings (tuned for phone & laptop speaker clarity: 220Hz–880Hz)
  private readonly chords: number[][] = [
    [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
    [220.0, 261.63, 329.63, 392.0, 493.88],  // Am9
    [174.61, 261.63, 329.63, 349.23, 440.0], // Fmaj7
    [196.0, 293.66, 329.63, 392.0, 440.0],   // G6/9
  ];

  // Peaceful studio arpeggio motifs paired to each chord
  private readonly motifs: number[][] = [
    [523.25, 659.25, 783.99, 987.77, 783.99, 659.25], // Cmaj9
    [440.0, 523.25, 659.25, 783.99, 659.25, 523.25],  // Am9
    [349.23, 523.25, 659.25, 880.0, 659.25, 523.25],  // Fmaj7
    [392.0, 587.33, 659.25, 783.99, 659.25, 587.33],  // G6/9
  ];

  private readonly bells: number[] = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AC =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();

        // Gentle mastering compressor keeps volume rich & clear without clipping
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 4;
        comp.attack.value = 0.005;
        comp.release.value = 0.18;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.95;
        this.masterGain.connect(comp);
        comp.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public setEnabled(on: boolean): void {
    this.enabled = on;
    if (on) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.playWelcomeChime();
      this.startAmbient();
    } else {
      this.stopAmbient();
      this.playOffTone();
    }
  }

  public setTabHidden(hidden: boolean): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(hidden ? 0.0001 : 0.95, now, 0.12);
  }

  private trackOsc(osc: OscillatorNode): void {
    this.activeNodes.push(osc);
    osc.onended = () => {
      const i = this.activeNodes.indexOf(osc);
      if (i >= 0) this.activeNodes.splice(i, 1);
    };
  }

  private playWelcomeChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const notes = [392.0, 523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.28, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  private playOffTone(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 392.0];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }

  private startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.stopAmbient();

    const amb = ctx.createGain();
    amb.gain.setValueAtTime(0.0001, ctx.currentTime);
    amb.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 0.9);

    // Warm studio low-pass filter wide enough (1900Hz) for crisp speaker presence
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, ctx.currentTime);
    filter.Q.setValueAtTime(0.6, ctx.currentTime);

    amb.connect(filter);
    filter.connect(this.masterGain);
    this.ambientGain = amb;

    const triggerPadChord = () => {
      if (!this.enabled || !this.ctx || !this.ambientGain) return;
      const now = this.ctx.currentTime;
      const chord = this.chords[this.chordIndex % this.chords.length];

      chord.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const noteGain = this.ctx!.createGain();
        // Mix triangle & soft sawtooth for warm Rhodes-like harmonics audible on phones
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq * (1 + (idx % 2 === 0 ? 0.0014 : -0.0014)), now);

        const peak = idx === 0 ? 0.22 : 0.14;
        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(peak, now + 1.1);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.6);

        osc.connect(noteGain);
        noteGain.connect(this.ambientGain!);
        osc.start(now);
        osc.stop(now + 5.8);
        this.trackOsc(osc);
      });
    };

    const triggerMelodyNote = () => {
      if (!this.enabled || !this.ctx || !this.ambientGain) return;
      const now = this.ctx.currentTime;
      const motif = this.motifs[this.chordIndex % this.motifs.length];
      const freq = motif[this.noteStep % motif.length];
      this.noteStep += 1;

      // Main warm electric-piano pluck + delicate echo repeat 0.34s later
      [
        { delay: 0, peak: 0.24, decay: 1.35 },
        { delay: 0.34, peak: 0.09, decay: 0.95 },
      ].forEach(({ delay, peak, decay }) => {
        const t = now + delay;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(peak, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);

        osc.connect(gain);
        gain.connect(this.ambientGain!);
        osc.start(t);
        osc.stop(t + decay + 0.08);
        this.trackOsc(osc);
      });
    };

    this.chordIndex = 0;
    this.noteStep = 0;
    triggerPadChord();
    setTimeout(() => {
      if (this.enabled) triggerMelodyNote();
    }, 380);

    this.chordTimer = setInterval(() => {
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
      triggerPadChord();
    }, 4800);

    this.melodyTimer = setInterval(triggerMelodyNote, 1200);
  }

  private stopAmbient(): void {
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.melodyTimer) {
      clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.ambientGain && this.ctx) {
      const now = this.ctx.currentTime;
      const refGain = this.ambientGain;
      refGain.gain.cancelScheduledValues(now);
      refGain.gain.setTargetAtTime(0.0001, now, 0.12);
      const oscs = [...this.activeNodes];
      this.activeNodes = [];
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {}
        });
        try {
          refGain.disconnect();
        } catch {}
      }, 420);
    }
    this.ambientGain = null;
  }

  // Tactile crisp studio click for buttons, filters, nav
  public playClick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.08);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.26, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  // Soft audible crystalline micro-tick for hovers
  public playHover(): void {
    if (!this.enabled) return;
    const tMs = performance.now();
    if (tMs - this.lastHoverAt < 75) return;
    this.lastHoverAt = tMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(1260, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  // Clear pentatonic ripple bell for touch / canvas taps
  public playTap(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const freq = this.bells[Math.floor(Math.random() * this.bells.length)];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.46);
  }
}

export const soundEngine = new StudioSoundEngine();
