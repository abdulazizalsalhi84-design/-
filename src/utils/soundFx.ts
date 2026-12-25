let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0,
  endFreq?: number
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playCorrectSound(streak = 1) {
  const boost = Math.min(streak - 1, 5) * 35;
  playTone(523.25 + boost, 0.14, 'triangle', 0.12, 0);
  playTone(659.25 + boost, 0.22, 'triangle', 0.14, 0.09);
}

export function playWrongSound() {
  playTone(260, 0.18, 'sine', 0.1, 0, 190);
  playTone(195, 0.22, 'sine', 0.08, 0.08, 165);
}

export function playVictorySound() {
  playTone(523.25, 0.18, 'triangle', 0.12, 0);
  playTone(659.25, 0.18, 'triangle', 0.12, 0.11);
  playTone(783.99, 0.2, 'triangle', 0.13, 0.22);
  playTone(1046.5, 0.42, 'triangle', 0.14, 0.34);
}

export function playClickSound() {
  playTone(440, 0.045, 'sine', 0.04, 0);
}
