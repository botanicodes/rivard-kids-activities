// Tiny synthesized sound effects using the Web Audio API (no audio files needed).

let context: AudioContext | null = null;

const getContext = () => {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume();
  return context;
};

const beep = (
  frequency: number,
  durationMs: number,
  startOffsetMs = 0,
  volume = 0.08,
) => {
  const ctx = getContext();
  if (!ctx) return;

  const start = ctx.currentTime + startOffsetMs / 1000;
  const end = start + durationMs / 1000;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(end);
};

export const sounds = {
  tick: () => beep(520 + Math.random() * 180, 45),
  tada: () => {
    beep(523, 140, 0, 0.12);
    beep(659, 140, 120, 0.12);
    beep(784, 140, 240, 0.12);
    beep(1047, 380, 360, 0.12);
  },
};
