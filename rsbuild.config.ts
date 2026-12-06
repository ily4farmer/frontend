import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { API_PREFIX } from './src/shared/config';

export default defineConfig(({ command, env }) => {
  const isProduction = env === 'production';

  return {
    plugins: [pluginReact()],
    server: {
      host: '127.0.0.1',
      port: Number(process.env.FRONTEND_PORT || 3000),
      open: command === 'dev',
      proxy: {
        [API_PREFIX]: {
          target: process.env.BACKEND_DOMAIN || 'http://127.0.0.1:4000',
          pathRewrite: { [`^${API_PREFIX}(?=/|\\?|$)`]: '' },
        },
      },
    },
    output: {
      filename: isProduction
        ? {
            js: '[name].[contenthash:8].js',
            css: '[name].[contenthash:8].css',
            image: '[name].[contenthash:8][ext]',
          }
        : undefined,
      sourceMap: isProduction ? false : { js: 'cheap-module-source-map', css: true },
    },
  };
});
