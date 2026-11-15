import { RouterProvider } from 'react-router';
import { routes } from './all-routes';

export const AppRoutes = () => {
  return <RouterProvider router={routes} />;
};
