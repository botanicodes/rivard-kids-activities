import { useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { celebrate } from '@/lib/confetti';
import { sounds } from '@/lib/sound';

import { useActivitySpinner } from '../hooks/use-activity-spinner';
import type { PickItem } from '../types';

import { ActivityCard } from './activity-card';
import { SpinButton, type SpinButtonLabels } from './spin-button';

export type PickerProps<T extends PickItem> = {
  items: T[];
  getBadge?: (item: T) => string;
  emptyEmoji: string;
  emptyText: string;
  buttonLabels: SpinButtonLabels;
  /** e.g. count => `${count} chores to choose from` */
  countLabel: (count: number) => string;
  /** Extra controls rendered above the card (filters). */
  controls?: (props: { disabled: boolean }) => ReactNode;
};

/** The spin-and-reveal experience, shared by the fun and chores modes. */
export const Picker = <T extends PickItem>({
  items,
  getBadge,
  emptyEmoji,
  emptyText,
  buttonLabels,
  countLabel,
  controls,
}: PickerProps<T>) => {
  const reduceMotion = useReducedMotion() ?? false;
  const [soundOn, setSoundOn] = useLocalStorage('sound-on', true);

  const spinner = useActivitySpinner({
    activities: items,
    instant: reduceMotion,
    onTick: () => soundOn && sounds.tick(),
    onComplete: () => {
      if (soundOn) sounds.tada();
      celebrate();
    },
  });

  return (
    <div className="flex w-full flex-col items-center gap-8">
      {controls?.({ disabled: spinner.isSpinning })}

      <ActivityCard
        activity={spinner.current}
        tick={spinner.tick}
        isSpinning={spinner.isSpinning}
        isDone={spinner.isDone}
        badge={spinner.current && getBadge ? getBadge(spinner.current) : undefined}
        emptyEmoji={emptyEmoji}
        emptyText={emptyText}
      />

      <SpinButton
        onClick={spinner.spin}
        isSpinning={spinner.isSpinning}
        hasPicked={spinner.current !== null}
        disabled={items.length === 0}
        labels={buttonLabels}
      />

      <Button
        variant="ghost"
        className="text-sm"
        onClick={() => setSoundOn(!soundOn)}
        aria-pressed={soundOn}
      >
        {soundOn ? '🔊 Sound on' : '🔇 Sound off'}
      </Button>

      <p className="text-sm text-white/70">{countLabel(items.length)}</p>
    </div>
  );
};
