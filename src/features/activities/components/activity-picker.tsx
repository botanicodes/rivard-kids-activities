import { useLocalStorage } from '@/hooks/use-local-storage';

import type { PickerMode } from '../types';

import { ChorePicker } from './chore-picker';
import { FunPicker } from './fun-picker';
import { ModeSwitch } from './mode-switch';

export const ActivityPicker = () => {
  const [mode, setMode] = useLocalStorage<PickerMode>('mode', 'fun');

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <ModeSwitch value={mode} onChange={setMode} />
      {mode === 'fun' ? <FunPicker /> : <ChorePicker />}
    </div>
  );
};
