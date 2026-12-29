import type { Activity, LocationFilter } from '../types';

export const filterByLocation = (activities: Activity[], filter: LocationFilter) =>
  filter === 'any'
    ? activities
    : activities.filter((a) => a.location === filter || a.location === 'anywhere');

const randomItem = <T>(items: readonly T[], random: () => number): T => {
  const item = items[Math.floor(random() * items.length)];
  if (item === undefined) throw new Error('Cannot pick from an empty list');
  return item;
};

/** Pick a random activity, avoiding the previous pick when there is a choice. */
export const pickActivity = (
  activities: Activity[],
  previousId?: string,
  random: () => number = Math.random,
): Activity => {
  const candidates =
    activities.length > 1 ? activities.filter((a) => a.id !== previousId) : activities;
  return randomItem(candidates, random);
};

/**
 * Build the list of activities shown while "spinning". Consecutive entries
 * never repeat, and the last entry is the final pick.
 */
export const buildSpinSequence = (
  activities: Activity[],
  final: Activity,
  length: number,
  random: () => number = Math.random,
): Activity[] => {
  const sequence: Activity[] = [];
  let last: string | undefined;

  for (let i = 0; i < length - 1; i++) {
    const next = pickActivity(activities, last, random);
    sequence.push(next);
    last = next.id;
  }

  // Avoid showing the winner twice in a row right at the end.
  if (activities.length > 1 && sequence.at(-1)?.id === final.id) {
    sequence[sequence.length - 1] = pickActivity(activities, final.id, random);
  }

  sequence.push(final);
  return sequence;
};

/**
 * Delays (ms) between spin ticks: fast at first, then easing out like a
 * slowing prize wheel.
 */
export const buildSpinDelays = (ticks: number, minDelay = 55, extraDelay = 420) =>
  Array.from({ length: ticks }, (_, i) =>
    Math.round(minDelay + (i / ticks) ** 3 * extraDelay),
  );
