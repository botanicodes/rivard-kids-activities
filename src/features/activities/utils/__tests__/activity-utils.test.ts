import type { Activity } from '../../types';
import {
  buildSpinDelays,
  buildSpinSequence,
  filterByLocation,
  pickActivity,
} from '../activity-utils';

const make = (id: string, location: Activity['location'] = 'inside'): Activity => ({
  id,
  title: id,
  emoji: '🎈',
  location,
  category: 'games',
});

const activities = [make('a', 'inside'), make('b', 'outside'), make('c', 'anywhere')];

describe('filterByLocation', () => {
  it('returns everything for "any"', () => {
    expect(filterByLocation(activities, 'any')).toHaveLength(3);
  });

  it('includes "anywhere" activities with inside/outside filters', () => {
    expect(filterByLocation(activities, 'inside').map((a) => a.id)).toEqual(['a', 'c']);
    expect(filterByLocation(activities, 'outside').map((a) => a.id)).toEqual(['b', 'c']);
  });
});

describe('pickActivity', () => {
  it('never repeats the previous pick when there are other options', () => {
    for (let i = 0; i < 50; i++) {
      expect(pickActivity(activities, 'a').id).not.toBe('a');
    }
  });

  it('returns the only activity when the list has one item', () => {
    expect(pickActivity([make('solo')], 'solo').id).toBe('solo');
  });

  it('throws on an empty list', () => {
    expect(() => pickActivity([])).toThrow();
  });
});

describe('buildSpinSequence', () => {
  it('ends with the final pick and never repeats back to back', () => {
    // Run many times: the sequence is random, so one pass can miss edge cases.
    for (let run = 0; run < 500; run++) {
      const final = activities[run % activities.length]!;
      const sequence = buildSpinSequence(activities, final, 20);

      expect(sequence).toHaveLength(20);
      expect(sequence.at(-1)).toBe(final);
      sequence.slice(1).forEach((activity, i) => {
        expect(activity.id).not.toBe(sequence[i]!.id);
      });
    }
  });

  it('works with two activities', () => {
    const two = activities.slice(0, 2);
    for (let run = 0; run < 100; run++) {
      const sequence = buildSpinSequence(two, two[0]!, 10);
      sequence.slice(1).forEach((activity, i) => {
        expect(activity.id).not.toBe(sequence[i]!.id);
      });
    }
  });
});

describe('buildSpinDelays', () => {
  it('slows down over time', () => {
    const delays = buildSpinDelays(10);
    expect(delays).toHaveLength(10);
    expect(delays[9]!).toBeGreaterThan(delays[0]!);
    delays
      .slice(1)
      .forEach((delay, i) => expect(delay).toBeGreaterThanOrEqual(delays[i]!));
  });
});
