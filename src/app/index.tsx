import { AppProvider } from './provider';
import { HomeRoute } from './routes/home';

export const App = () => (
  <AppProvider>
    <HomeRoute />
  </AppProvider>
);
