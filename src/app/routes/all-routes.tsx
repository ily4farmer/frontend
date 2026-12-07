import { loadRemote } from '@module-federation/enhanced/runtime';
import type { ComponentType } from 'react';
import { createBrowserRouter, Outlet, type RouteObject } from 'react-router';
import { NotFoundPage } from '@/pages/NotFound';
import { RouteId, RouteUrl } from '@/shared/routes';
import type { RemoteRegistration } from './remote-registry';
import { RouteErrorBoundary } from './route-error-boundary';

const RemoteRouteLoading = () => {
  return <p role="status">Загрузка раздела…</p>;
};

const createRemoteRoute = ({ name, mountPath, expose }: RemoteRegistration): RouteObject => {
  const moduleId = `${name}/${expose}`;
  return {
    path: `${mountPath.slice(1)}/*`,
    HydrateFallback: RemoteRouteLoading,
    ErrorBoundary: RouteErrorBoundary,
    lazy: async () => {
      try {
        const remote = await loadRemote<{ default?: ComponentType }>(moduleId);
        if (typeof remote?.default !== 'function') {
          throw new Error('Модуль должен экспортировать React-компонент по умолчанию');
        }
        return { Component: remote.default };
      } catch (error) {
        console.error(`Не удалось загрузить микрофронтенд ${moduleId}`, error);
        throw error;
      }
    },
  };
};

export const createAppRouter = (remotes: RemoteRegistration[]) => {
  return createBrowserRouter([
    {
      path: RouteUrl[RouteId.main],
      Component: Outlet,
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
        ...remotes.map(createRemoteRoute),
        {
          path: RouteUrl[RouteId.notFound],
          Component: NotFoundPage,
        },
      ],
    },
  ]);
};
