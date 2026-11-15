import '@fontsource-variable/inter/wght.css';
import './styles/styles.css';
import { AppProviders } from '../providers/providers';
import { AppRoutes } from '../routes/routes';

export const App = () => {
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
};
