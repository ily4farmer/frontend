import { registerRemotes } from '@module-federation/enhanced/runtime';
import { use } from 'react';
import { RouterProvider } from 'react-router';
import { createAppRouter } from './all-routes';
import { loadRemoteRegistry } from './remote-registry';

const router = loadRemoteRegistry()
  .then(remotes => {
    if (remotes.length > 0) {
      registerRemotes(remotes.map(({ name, entry }) => ({ name, entry })));
    }
    return remotes;
  })
  .catch(error => {
    console.error('Не удалось загрузить реестр микрофронтендов', error);
    return [];
  })
  .then(createAppRouter);

export const AppRoutes = () => {
  const appRouter = use(router);
  return <RouterProvider router={appRouter} />;
};
