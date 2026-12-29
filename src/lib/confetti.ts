import confetti from 'canvas-confetti';

const COLORS = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];

export const celebrate = () => {
  const defaults = { colors: COLORS, disableForReducedMotion: true, zIndex: 50 };

  void confetti({ ...defaults, particleCount: 90, spread: 80, origin: { y: 0.55 } });
  void confetti({
    ...defaults,
    particleCount: 50,
    angle: 60,
    spread: 60,
    origin: { x: 0, y: 0.7 },
  });
  void confetti({
    ...defaults,
    particleCount: 50,
    angle: 120,
    spread: 60,
    origin: { x: 1, y: 0.7 },
  });
};
