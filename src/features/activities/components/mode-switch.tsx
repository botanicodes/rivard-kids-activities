import {
  SegmentedControl,
  type SegmentedOption,
} from '@/components/ui/segmented-control';

import type { PickerMode } from '../types';

const options: Array<SegmentedOption<PickerMode>> = [
  { value: 'fun', label: '🎉 Fun' },
  { value: 'chores', label: '🧹 Chores' },
];

type ModeSwitchProps = {
  value: PickerMode;
  onChange: (value: PickerMode) => void;
};

export const ModeSwitch = (props: ModeSwitchProps) => (
  <SegmentedControl
    id="mode"
    label="Fun or chores?"
    options={options}
    size="lg"
    {...props}
  />
);
