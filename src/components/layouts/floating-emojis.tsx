import { motion, useReducedMotion } from 'motion/react';

const EMOJIS = ['🎈', '⭐', '🎨', '⚽', '🧸', '🎲', '✈️', '🪁', '🎵', '🌈', '🃏', '🏰'];

// Positions are randomized once when the module loads, not on every render.
const ITEMS = EMOJIS.map((emoji, i) => ({
  emoji,
  left: `${(i / EMOJIS.length) * 100 + Math.random() * 6}%`,
  top: `${10 + Math.random() * 80}%`,
  duration: 6 + Math.random() * 6,
  delay: Math.random() * 3,
}));

/** Decorative emojis drifting in the background. */
export const FloatingEmojis = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {ITEMS.map((item) => (
        <motion.span
          key={item.emoji}
          className="absolute text-4xl opacity-25 sm:text-5xl"
          style={{ left: item.left, top: item.top }}
          animate={reduceMotion ? {} : { y: [0, -30, 0], rotate: [0, 12, -12, 0] }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  );
};
