import { useCallback, useEffect, useRef, useState } from 'react';

import type { PickItem } from '../types';
import {
  buildSpinDelays,
  buildSpinSequence,
  pickActivity,
} from '../utils/activity-utils';

const SPIN_TICKS = 24;

type UseActivitySpinnerOptions<T extends PickItem> = {
  activities: T[];
  /** Skip the cycling animation (e.g. when the user prefers reduced motion). */
  instant?: boolean;
  onTick?: (activity: T) => void;
  onComplete?: (activity: T) => void;
};

export type SpinnerState<T extends PickItem> = {
  current: T | null;
  /** Increments on every change so animations replay even for the same activity. */
  tick: number;
  isSpinning: boolean;
  isDone: boolean;
};

export const useActivitySpinner = <T extends PickItem>({
  activities,
  instant = false,
  onTick,
  onComplete,
}: UseActivitySpinnerOptions<T>) => {
  const [state, setState] = useState<SpinnerState<T>>({
    current: null,
    tick: 0,
    isSpinning: false,
    isDone: false,
  });
  const timeoutRef = useRef<number | undefined>(undefined);
  const lastPickRef = useRef<string | undefined>(undefined);

  // Keep the latest callbacks without restarting a spin when they change.
  const callbacks = useRef({ onTick, onComplete });
  useEffect(() => {
    callbacks.current = { onTick, onComplete };
  });

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const spin = useCallback(() => {
    if (activities.length === 0) return;
    window.clearTimeout(timeoutRef.current);

    const final = pickActivity(activities, lastPickRef.current);
    lastPickRef.current = final.id;

    if (instant) {
      setState((s) => ({
        current: final,
        tick: s.tick + 1,
        isSpinning: false,
        isDone: true,
      }));
      callbacks.current.onComplete?.(final);
      return;
    }

    const sequence = buildSpinSequence(activities, final, SPIN_TICKS);
    const delays = buildSpinDelays(SPIN_TICKS);

    const step = (index: number) => {
      const activity = sequence[index];
      if (!activity) return;
      const isLast = index === sequence.length - 1;

      setState((s) => ({
        current: activity,
        tick: s.tick + 1,
        isSpinning: !isLast,
        isDone: isLast,
      }));

      if (isLast) {
        callbacks.current.onComplete?.(activity);
      } else {
        callbacks.current.onTick?.(activity);
        timeoutRef.current = window.setTimeout(() => step(index + 1), delays[index]);
      }
    };

    setState((s) => ({ ...s, isSpinning: true, isDone: false }));
    step(0);
  }, [activities, instant]);

  return { ...state, spin };
};
