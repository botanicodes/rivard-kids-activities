import { MainLayout } from '@/components/layouts';
import { ActivityPicker } from '@/features/activities';

export const HomeRoute = () => (
  <MainLayout title="What Should I Do?" subtitle="Tap the button to find something to do!">
    <ActivityPicker />
  </MainLayout>
);
