import { motion } from 'motion/react';

import { cn } from '@/utils/cn';

export type SegmentedOption<T extends string> = { value: T; label: string };

type SegmentedControlProps<T extends string> = {
  /** Unique per control on the page; drives the sliding highlight animation. */
  id: string;
  label: string;
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
  size?: 'md' | 'lg';
};

export const SegmentedControl = <T extends string>({
  id,
  label,
  options,
  value,
  onChange,
  disabled,
  size = 'md',
}: SegmentedControlProps<T>) => (
  <div
    role="radiogroup"
    aria-label={label}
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
            'relative rounded-full font-bold transition-colors',
            size === 'lg'
              ? 'px-6 py-3 text-lg sm:text-xl'
              : 'px-4 py-2 text-sm sm:text-base',
            'focus-visible:ring-4 focus-visible:ring-white/70 focus-visible:outline-none',
            'disabled:cursor-not-allowed',
            selected ? 'text-violet-700' : 'text-white hover:bg-white/10',
          )}
        >
          {selected && (
            <motion.span
              layoutId={`${id}-pill`}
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
