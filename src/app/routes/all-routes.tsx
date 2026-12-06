import { createBrowserRouter, Outlet } from 'react-router';
import { NotFoundPage } from '@/pages/NotFound';
import { RouteId, RouteUrl } from '@/shared/routes';
import { RouteErrorBoundary } from './route-error-boundary';

function Root() {
  return <Outlet />;
}

export const routes = createBrowserRouter([
  {
    path: RouteUrl[RouteId.main],
    Component: Root,
    ErrorBoundary: RouteErrorBoundary,
    children: [
      {
        index: true,
        lazy: async () => {
          const { MainPage } = await import('@/pages/Main');
          return { Component: MainPage };
        },
      },
      {
        path: RouteUrl[RouteId.todo],
        lazy: async () => {
          const { TodoPage } = await import('@/pages/Todo');
          return { Component: TodoPage };
        },
      },
      {
        path: RouteUrl[RouteId.notFound],
        Component: NotFoundPage,
      },
    ],
  },
]);
