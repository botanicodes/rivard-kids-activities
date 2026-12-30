import {
  SegmentedControl,
  type SegmentedOption,
} from '@/components/ui/segmented-control';

import type { LocationFilter as LocationFilterValue } from '../types';

const options: Array<SegmentedOption<LocationFilterValue>> = [
  { value: 'any', label: '✨ Anywhere' },
  { value: 'inside', label: '🏠 Inside' },
  { value: 'outside', label: '🌳 Outside' },
];

type LocationFilterProps = {
  value: LocationFilterValue;
  onChange: (value: LocationFilterValue) => void;
  disabled?: boolean;
};

export const LocationFilter = (props: LocationFilterProps) => (
  <SegmentedControl
    id="location"
    label="Where do you want to play?"
    options={options}
    {...props}
  />
);
