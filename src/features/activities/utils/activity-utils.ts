import type { Activity, LocationFilter, PickItem } from '../types';

export const filterByLocation = (activities: Activity[], filter: LocationFilter) =>
  filter === 'any'
    ? activities
    : activities.filter((a) => a.location === filter || a.location === 'anywhere');

const randomItem = <T>(items: readonly T[], random: () => number): T => {
  const item = items[Math.floor(random() * items.length)];
  if (item === undefined) throw new Error('Cannot pick from an empty list');
  return item;
};

/** Pick a random item, avoiding the given ids when there is a choice. */
export const pickActivity = <T extends PickItem>(
  activities: T[],
  avoid?: string | string[],
  random: () => number = Math.random,
): T => {
  const avoidIds = new Set(avoid === undefined ? [] : [avoid].flat());
  const candidates = activities.filter((a) => !avoidIds.has(a.id));
  return randomItem(candidates.length > 0 ? candidates : activities, random);
};

/**
 * Build the list of activities shown while "spinning". Consecutive entries
 * never repeat, and the last entry is the final pick.
 */
export const buildSpinSequence = <T extends PickItem>(
  activities: T[],
  final: T,
  length: number,
  random: () => number = Math.random,
): T[] => {
  // Build backward from the winner so each entry only has to differ from the
  // one after it. That is always possible with 2+ activities.
  const sequence: T[] = [final];

  while (sequence.length < length) {
    sequence.unshift(pickActivity(activities, sequence[0]?.id, random));
  }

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
