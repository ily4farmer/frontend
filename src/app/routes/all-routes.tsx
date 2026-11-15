import { createBrowserRouter, Outlet } from 'react-router';
import { RouteId, RouteUrl } from '../../shared/consts';

function Root() {
  return <Outlet />;
}

export const routes = createBrowserRouter([
  {
    path: RouteUrl[RouteId.main],
    Component: Root,
    children: [
      {
        index: true,
        lazy: async () => {
          const { MainPage } = await import('../../pages/Main');
          return { Component: MainPage };
        },
      },
      {
        path: RouteUrl[RouteId.about],
        lazy: async () => {
          const { AboutPage } = await import('../../pages/About');
          return { Component: AboutPage };
        },
      },
      {
        path: RouteUrl[RouteId.notFound],
        lazy: async () => {
          const { NotFoundPage } = await import('../../pages/NotFound');
          return { Component: NotFoundPage };
        },
      },
    ],
  },
]);
