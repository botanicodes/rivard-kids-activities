import { MainLayout } from '@/components/layouts';
import { ActivityPicker } from '@/features/activities';

export const HomeRoute = () => (
  <MainLayout title="What Should I Do?" subtitle="Tap the button and find something fun!">
    <ActivityPicker />
  </MainLayout>
);
