import { ErrorFallback } from '@/components/ui/error-fallback';
import { Spinner } from '@/components/ui/spinner';

import { useChores } from '../api/get-chores';

import { Picker } from './picker';

export const ChorePicker = () => {
  const choresQuery = useChores();

  if (choresQuery.isPending) return <Spinner label="Loading chores" />;

  if (choresQuery.isError) {
    return (
      <ErrorFallback
        message="Oops! We couldn't load the chore list."
        onRetry={() => void choresQuery.refetch()}
      />
    );
  }

  return (
    <Picker
      items={choresQuery.data}
      getBadge={() => '💪 You can do it!'}
      emptyEmoji="🧹"
      emptyText="Time to help out! Which chore will it be?"
      buttonLabels={{
        start: 'Pick My Chore! 🧹',
        spinning: 'Picking… 🎰',
        again: 'Pick Another! 🔄',
      }}
      countLabel={(count) =>
        `${count} ${count === 1 ? 'chore' : 'chores'} to choose from`
      }
    />
  );
};
