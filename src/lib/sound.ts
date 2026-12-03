// Pure WebAudio studio sound engine for the portfolio — zero external audio
// downloads, instant load, mobile-safe AudioContext unlock, auto-pauses when
// the tab is hidden, and strictly OFF by default until toggled on.

class StudioSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientTimer: ReturnType<typeof setInterval> | null = null;
  private ambientOscs: OscillatorNode[] = [];
  private enabled = false;
  private lastHoverAt = 0;
  private chordIndex = 0;

  // Warm, peaceful studio jazz-ambient voicings (Cmaj9 -> Am9 -> Fmaj9 -> G6/9)
  private readonly chords: number[][] = [
    [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    [110.0, 164.81, 196.0, 246.94, 261.63],  // Am9
    [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
    [196.0, 246.94, 293.66, 329.63, 440.0],  // G6/9
  ];

  // C major pentatonic bell frequencies for gentle atmospheric sparkle notes
  private readonly bells: number[] = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.85;
        this.masterGain.connect(this.ctx.destination);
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
    this.masterGain.gain.setTargetAtTime(hidden ? 0.0001 : 0.85, now, 0.15);
  }

  private playWelcomeChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const notes = [392.0, 523.25, 659.25, 783.99]; // G4 C5 E5 G5 warm rising chime
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.6);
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
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  }

  private startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.stopAmbient();

    const amb = ctx.createGain();
    amb.gain.setValueAtTime(0.0001, ctx.currentTime);
    amb.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.4);

    // Warm low-pass filter makes the ambient pad silky & unobtrusive
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(640, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    amb.connect(filter);
    filter.connect(this.masterGain);
    this.ambientGain = amb;

    const triggerPadChord = () => {
      if (!this.enabled || !this.ctx || !this.ambientGain) return;
      const now = this.ctx.currentTime;
      const chord = this.chords[this.chordIndex % this.chords.length];
      this.chordIndex += 1;

      chord.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const noteGain = this.ctx!.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        // Tiny warm analog detune
        osc.frequency.setValueAtTime(freq * (1 + (idx % 2 === 0 ? 0.0012 : -0.0012)), now);

        const peak = idx === 0 ? 0.14 : 0.065;
        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(peak, now + 1.8);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.2);

        osc.connect(noteGain);
        noteGain.connect(this.ambientGain!);
        osc.start(now);
        osc.stop(now + 6.4);
        this.ambientOscs.push(osc);
        osc.onended = () => {
          const i = this.ambientOscs.indexOf(osc);
          if (i >= 0) this.ambientOscs.splice(i, 1);
        };
      });

      // Delicate harmonic Rhodes sparkle droplet mid-chord
      const bellFreq = this.bells[(this.chordIndex * 2) % this.bells.length];
      const bellTime = now + 2.2;
      const bellOsc = this.ctx.createOscillator();
      const bellGain = this.ctx.createGain();
      bellOsc.type = "sine";
      bellOsc.frequency.setValueAtTime(bellFreq, bellTime);
      bellGain.gain.setValueAtTime(0.0001, bellTime);
      bellGain.gain.linearRampToValueAtTime(0.045, bellTime + 0.03);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, bellTime + 1.8);
      bellOsc.connect(bellGain);
      bellGain.connect(this.ambientGain);
      bellOsc.start(bellTime);
      bellOsc.stop(bellTime + 1.9);
      this.ambientOscs.push(bellOsc);
    };

    triggerPadChord();
    this.ambientTimer = setInterval(triggerPadChord, 4800);
  }

  private stopAmbient(): void {
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.ambientGain && this.ctx) {
      const now = this.ctx.currentTime;
      const refGain = this.ambientGain;
      refGain.gain.cancelScheduledValues(now);
      refGain.gain.setTargetAtTime(0.0001, now, 0.14);
      const oscs = [...this.ambientOscs];
      this.ambientOscs = [];
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {}
        });
        try {
          refGain.disconnect();
        } catch {}
      }, 450);
    }
    this.ambientGain = null;
  }

  // Tactile crisp studio pop-click for buttons, filters, nav
  public playClick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.075);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  // Delicate crystalline micro-tick for hovers (throttled so fast sweeps stay silky)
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
    osc.frequency.exponentialRampToValueAtTime(1240, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  // Pleasant ripple tone for touch / canvas taps
  public playTap(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const freq = this.bells[Math.floor(Math.random() * this.bells.length)];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }
}

export const soundEngine = new StudioSoundEngine();
