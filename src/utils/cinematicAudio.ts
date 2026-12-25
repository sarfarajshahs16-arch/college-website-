// Subtle procedural Web Audio soundscape for the 4-scene cinematic intro (zero external audio files).

export class CinematicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private enabled = false;
  private lastScene = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public enable(): boolean {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0001;
        this.masterGain.connect(this.ctx.destination);

        this.droneFilter = this.ctx.createBiquadFilter();
        this.droneFilter.type = 'lowpass';
        this.droneFilter.frequency.value = 260;
        this.droneFilter.Q.value = 2.4;
        this.droneFilter.connect(this.masterGain);

        this.droneOscA = this.ctx.createOscillator();
        this.droneOscA.type = 'sawtooth';
        this.droneOscA.frequency.value = 55;
        const gainA = this.ctx.createGain();
        gainA.gain.value = 0.14;
        this.droneOscA.connect(gainA);
        gainA.connect(this.droneFilter);
        this.droneOscA.start();

        this.droneOscB = this.ctx.createOscillator();
        this.droneOscB.type = 'triangle';
        this.droneOscB.frequency.value = 110.25;
        const gainB = this.ctx.createGain();
        gainB.gain.value = 0.11;
        this.droneOscB.connect(gainB);
        gainB.connect(this.droneFilter);
        this.droneOscB.start();
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.enabled = true;
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.32, now, 0.25);
      }
      return true;
    } catch {
      return false;
    }
  }

  public disable(): void {
    this.enabled = false;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
    }
  }

  public triggerSceneCue(scene: number): void {
    if (!this.enabled || !this.ctx || !this.masterGain || scene === this.lastScene) return;
    this.lastScene = scene;
    const now = this.ctx.currentTime;

    if (this.droneFilter) {
      const targetFreq = scene === 1 ? 260 : scene === 2 ? 620 : scene === 3 ? 1100 : 420;
      this.droneFilter.frequency.cancelScheduledValues(now);
      this.droneFilter.frequency.setTargetAtTime(targetFreq, now, 0.35);
    }

    if (scene === 2) {
      this.playShimmerChime(523.25, 0.14, 1.3);
      this.playShimmerChime(783.99, 0.08, 1.7);
    } else if (scene === 3) {
      this.playDissolveSweep();
    } else if (scene === 4) {
      this.playShimmerChime(261.63, 0.16, 2.2);
      this.playShimmerChime(392.0, 0.12, 2.4);
      this.playShimmerChime(587.33, 0.09, 2.6);
    }
  }

  private playShimmerChime(freq: number, volume: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.008, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private playDissolveSweep(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 1.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.48));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + 1.35);
    filter.Q.value = 1.6;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.38);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 1.4);
  }

  public dispose(): void {
    try {
      this.droneOscA?.stop();
      this.droneOscB?.stop();
      void this.ctx?.close();
    } catch {
      // ignore close errors
    }
    this.ctx = null;
    this.masterGain = null;
    this.droneOscA = null;
    this.droneOscB = null;
    this.droneFilter = null;
    this.enabled = false;
  }
}
