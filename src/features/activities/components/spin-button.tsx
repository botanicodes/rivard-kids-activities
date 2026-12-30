import { motion } from 'motion/react';

export type SpinButtonLabels = {
  start: string;
  spinning: string;
  again: string;
};

type SpinButtonProps = {
  onClick: () => void;
  isSpinning: boolean;
  hasPicked: boolean;
  disabled?: boolean;
  labels: SpinButtonLabels;
};

export const SpinButton = ({
  onClick,
  isSpinning,
  hasPicked,
  disabled,
  labels,
}: SpinButtonProps) => (
  <motion.button
    type="button"
    onClick={onClick}
    disabled={isSpinning || disabled}
    className="rounded-full bg-gradient-to-b from-amber-300 to-orange-500 px-10 py-5 text-2xl font-extrabold text-white shadow-[0_8px_0_#c2410c] focus-visible:ring-8 focus-visible:ring-white/70 focus-visible:outline-none disabled:cursor-wait sm:text-3xl"
    style={{ textShadow: '0 2px 0 rgba(0,0,0,0.2)' }}
    whileHover={{ scale: 1.06 }}
    whileTap={{ scale: 0.92, y: 6, boxShadow: '0 2px 0 #c2410c' }}
    animate={isSpinning ? { scale: [1, 0.96, 1] } : { scale: 1 }}
    transition={isSpinning ? { duration: 0.4, repeat: Infinity } : { type: 'spring' }}
  >
    {isSpinning ? labels.spinning : hasPicked ? labels.again : labels.start}
  </motion.button>
);
