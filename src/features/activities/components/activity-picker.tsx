import { useReducedMotion } from 'motion/react';
import { useMemo } from 'react';

import { Button } from '@/components/ui/button';
import { ErrorFallback } from '@/components/ui/error-fallback';
import { Spinner } from '@/components/ui/spinner';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { celebrate } from '@/lib/confetti';
import { sounds } from '@/lib/sound';

import { useActivities } from '../api/get-activities';
import { useActivitySpinner } from '../hooks/use-activity-spinner';
import type { LocationFilter as LocationFilterValue } from '../types';
import { filterByLocation } from '../utils/activity-utils';

import { ActivityCard } from './activity-card';
import { LocationFilter } from './location-filter';
import { SpinButton } from './spin-button';

export const ActivityPicker = () => {
  const activitiesQuery = useActivities();
  const reduceMotion = useReducedMotion() ?? false;
  const [location, setLocation] = useLocalStorage<LocationFilterValue>('location', 'any');
  const [soundOn, setSoundOn] = useLocalStorage('sound-on', true);

  const activities = useMemo(
    () => filterByLocation(activitiesQuery.data ?? [], location),
    [activitiesQuery.data, location],
  );

  const spinner = useActivitySpinner({
    activities,
    instant: reduceMotion,
    onTick: () => soundOn && sounds.tick(),
    onComplete: () => {
      if (soundOn) sounds.tada();
      celebrate();
    },
  });

  if (activitiesQuery.isPending) return <Spinner label="Loading fun ideas" />;

  if (activitiesQuery.isError) {
    return (
      <ErrorFallback
        message="Oops! We couldn't load the activity list."
        onRetry={() => void activitiesQuery.refetch()}
      />
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <LocationFilter
        value={location}
        onChange={setLocation}
        disabled={spinner.isSpinning}
      />

      <ActivityCard
        activity={spinner.current}
        tick={spinner.tick}
        isSpinning={spinner.isSpinning}
        isDone={spinner.isDone}
      />

      <SpinButton
        onClick={spinner.spin}
        isSpinning={spinner.isSpinning}
        hasPicked={spinner.current !== null}
        disabled={activities.length === 0}
      />

      <Button
        variant="ghost"
        className="text-sm"
        onClick={() => setSoundOn(!soundOn)}
        aria-pressed={soundOn}
      >
        {soundOn ? '🔊 Sound on' : '🔇 Sound off'}
      </Button>

      <p className="text-sm text-white/70">
        {activities.length} fun ideas to choose from
      </p>
    </div>
  );
};
