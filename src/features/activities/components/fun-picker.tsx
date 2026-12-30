import { useMemo } from 'react';

import { ErrorFallback } from '@/components/ui/error-fallback';
import { Spinner } from '@/components/ui/spinner';
import { useLocalStorage } from '@/hooks/use-local-storage';

import { useActivities } from '../api/get-activities';
import type { Activity, LocationFilter as LocationFilterValue } from '../types';
import { filterByLocation } from '../utils/activity-utils';

import { LocationFilter } from './location-filter';
import { Picker } from './picker';

const categoryLabels: Record<Activity['category'], string> = {
  active: '🏃 Get moving',
  creative: '🎨 Get creative',
  brainy: '🧠 Brain power',
  games: '🎲 Game time',
  building: '🔨 Build it',
};

export const FunPicker = () => {
  const activitiesQuery = useActivities();
  const [location, setLocation] = useLocalStorage<LocationFilterValue>('location', 'any');

  const activities = useMemo(
    () => filterByLocation(activitiesQuery.data ?? [], location),
    [activitiesQuery.data, location],
  );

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
    <Picker
      items={activities}
      getBadge={(activity) => categoryLabels[activity.category]}
      emptyEmoji="🤔"
      emptyText="Bored? Let's find something fun!"
      buttonLabels={{
        start: 'What Should I Do? 🎉',
        spinning: 'Picking… 🎰',
        again: 'Pick Again! 🔄',
      }}
      countLabel={(count) => `${count} fun ideas to choose from`}
      controls={({ disabled }) => (
        <LocationFilter value={location} onChange={setLocation} disabled={disabled} />
      )}
    />
  );
};
