import { AnimatePresence, motion } from 'motion/react';

import { cn } from '@/utils/cn';

import type { Activity } from '../types';

type ActivityCardProps = {
  activity: Activity | null;
  tick: number;
  isSpinning: boolean;
  isDone: boolean;
};

const categoryLabels: Record<Activity['category'], string> = {
  active: '🏃 Get moving',
  creative: '🎨 Get creative',
  brainy: '🧠 Brain power',
  games: '🎲 Game time',
  building: '🔨 Build it',
};

export const ActivityCard = ({
  activity,
  tick,
  isSpinning,
  isDone,
}: ActivityCardProps) => (
  <motion.div
    className={cn(
      'relative w-full max-w-xl overflow-hidden rounded-[2rem] bg-white p-6 shadow-2xl sm:p-10',
      'ring-8 ring-white/40',
    )}
    animate={
      isDone
        ? { scale: [1, 1.08, 0.97, 1.02, 1], rotate: [0, -2, 2, -1, 0] }
        : isSpinning
          ? { scale: 1.02 }
          : { scale: 1 }
    }
    transition={{ duration: isDone ? 0.7 : 0.2 }}
  >
    {/* Slot-machine window */}
    <div className="relative flex h-64 items-center justify-center sm:h-72">
      <AnimatePresence mode="popLayout" initial={false}>
        {activity ? (
          <motion.div
            key={tick}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center"
            initial={{
              y: isSpinning ? -120 : 40,
              opacity: 0,
              filter: isSpinning ? 'blur(4px)' : 'blur(0px)',
            }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: 120, opacity: 0, filter: 'blur(4px)' }}
            transition={
              isSpinning
                ? { duration: 0.08, ease: 'linear' }
                : { type: 'spring', stiffness: 260, damping: 18 }
            }
          >
            <motion.span
              className="text-8xl sm:text-9xl"
              aria-hidden
              animate={
                isDone ? { rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.3, 1] } : {}
              }
              transition={{ duration: 0.9, delay: 0.15 }}
            >
              {activity.emoji}
            </motion.span>
            <p
              data-testid="activity-title"
              className="text-2xl leading-tight font-bold text-slate-800 sm:text-3xl"
            >
              {activity.title}
            </p>
            {isDone && (
              <motion.span
                className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-700"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {categoryLabels[activity.category]}
              </motion.span>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            className="flex flex-col items-center gap-4 text-center"
            exit={{ y: 120, opacity: 0 }}
          >
            <motion.span
              className="text-8xl sm:text-9xl"
              aria-hidden
              animate={{ rotate: [0, 10, -10, 0], y: [0, -8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              🤔
            </motion.span>
            <p className="text-2xl font-bold text-slate-500">
              Bored? Let&apos;s find something fun!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

    {/* Screen reader announcement of the final pick */}
    <p className="sr-only" aria-live="polite">
      {isDone && activity ? `You should: ${activity.title}` : ''}
    </p>
  </motion.div>
);
