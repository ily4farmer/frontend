import type { BrowserHistory } from 'history';
import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import { FederatedComponent } from '@/app/FederatedComponent';
import { NotFoundPage } from '@/pages/NotFound';
import { AUTH_REMOTE_URL } from '@/shared/config';
import { AppHistoryService } from '@/shared/lib/services/appHistory';
import { RouteUrl } from '@/shared/routes';
import { CustomRouter } from './CustomRouter';

const MainPage = lazy(async () => ({ default: (await import('@/pages/Main')).MainPage }));
const TodoPage = lazy(async () => ({ default: (await import('@/pages/Todo')).TodoPage }));

type AppRoutesProps = { baseURL: string; history: BrowserHistory };

export const AppRoutes = ({ baseURL, history }: AppRoutesProps) => (
  <CustomRouter basename={baseURL} history={history}>
    <Routes>
      <Route index element={<MainPage />} />
      <Route path={RouteUrl.todo} element={<TodoPage />} />
      <Route
        path="auth/*"
        element={
          <FederatedComponent
            remoteUrl={AUTH_REMOTE_URL}
            scope="auth"
            module="./AuthApp"
            props={{ baseURL: AppHistoryService.historyPush('auth'), history }}
          />
        }
      />
      <Route path={RouteUrl.notFound} element={<NotFoundPage />} />
    </Routes>
  </CustomRouter>
);
