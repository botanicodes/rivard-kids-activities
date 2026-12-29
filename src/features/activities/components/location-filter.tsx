import { motion } from 'motion/react';

import { cn } from '@/utils/cn';

import type { LocationFilter as LocationFilterValue } from '../types';

const options: Array<{ value: LocationFilterValue; label: string }> = [
  { value: 'any', label: '✨ Anywhere' },
  { value: 'inside', label: '🏠 Inside' },
  { value: 'outside', label: '🌳 Outside' },
];

type LocationFilterProps = {
  value: LocationFilterValue;
  onChange: (value: LocationFilterValue) => void;
  disabled?: boolean;
};

export const LocationFilter = ({ value, onChange, disabled }: LocationFilterProps) => (
  <div
    role="radiogroup"
    aria-label="Where do you want to play?"
    className="flex rounded-full bg-white/15 p-1 backdrop-blur"
  >
    {options.map((option) => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={selected}
          disabled={disabled}
          onClick={() => onChange(option.value)}
          className={cn(
            'relative rounded-full px-4 py-2 text-sm font-bold transition-colors sm:text-base',
            'focus-visible:ring-4 focus-visible:ring-white/70 focus-visible:outline-none',
            selected ? 'text-violet-700' : 'text-white hover:bg-white/10',
          )}
        >
          {selected && (
            <motion.span
              layoutId="location-pill"
              className="absolute inset-0 rounded-full bg-white shadow"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative">{option.label}</span>
        </button>
      );
    })}
  </div>
);
