// Gentle, warm ambient piano chord progression rendered via Web Audio API.
// Zero autoplay, zero external audio dependencies, soft fade in/out.

const CHORDS = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [196.0, 246.94, 293.66, 329.63, 392.0], // G6
];

const MELODY_NOTES = [
  523.25, 659.25, 587.33, 493.88, 523.25, 392.0, 440.0, 523.25, 659.25, 783.99, 659.25, 587.33,
];

class GentleMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private chordIndex = 0;
  private melodyIndex = 0;
  private playing = false;

  public start() {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.24, this.ctx.currentTime + 1.8);
    }

    this.playStep();
    this.timer = window.setInterval(() => this.playStep(), 3600);
  }

  private playTone(freq: number, startTime: number, duration: number, volume: number, type: OscillatorType = 'sine') {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  private playStep() {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime;
    const chord = CHORDS[this.chordIndex % CHORDS.length];
    this.chordIndex++;

    // Warm soft pad + gentle arpeggiated piano shimmer
    chord.forEach((freq, idx) => {
      this.playTone(freq * 0.5, now, 4.1, idx === 0 ? 0.13 : 0.06, 'sine');
      this.playTone(freq, now + idx * 0.28, 3.2, 0.075, 'triangle');
    });

    // Delicate top melody notes
    for (let i = 0; i < 3; i++) {
      const note = MELODY_NOTES[this.melodyIndex % MELODY_NOTES.length];
      this.melodyIndex++;
      this.playTone(note, now + 0.5 + i * 1.05, 2.2, 0.065, 'sine');
    }
  }

  public stop() {
    if (!this.playing) return;
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.1);
    }
  }

  public isPlaying() {
    return this.playing;
  }
}

export const musicEngine = new GentleMusicEngine();
