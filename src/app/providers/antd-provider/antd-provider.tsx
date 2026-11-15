import { App as AntdApp, ConfigProvider } from 'antd';
import type { ReactNode } from 'react';
import { appStyles } from '../../../shared/consts/appStyles';

export const AntdProvider = ({ children }: { children: ReactNode }) => (
  <ConfigProvider theme={appStyles}>
    <AntdApp style={{ display: 'block', minWidth: '100%', minHeight: '100vh' }}>{children}</AntdApp>
  </ConfigProvider>
);
