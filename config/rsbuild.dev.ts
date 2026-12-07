import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { hostFederation } from './module-federation.config';

const API_PREFIX = '/api';

export default defineConfig({
  mode: 'development',
  targer: 'web',
  server: {
    host: 'localhost',
    port: Number(process.env.FRONTEND_PORT || 3000),
    open: true,
    cors: { origin: '*' },
    publicDir: [{ name: 'public' }, { name: 'config/runtime', copyOnBuild: false }],
  },
  sourceMap: {
    js: 'cheap-module-source-map',
    css: true,
  },
  proxy: {
    [API_PREFIX]: {
      target: process.env.BACKEND_DOMAIN || 'http://127.0.0.1:4000',
      pathRewrite: { [`^${API_PREFIX}(?=/|\\?|$)`]: '' },
    },
  },
  plugins: [pluginReact(), hostFederation()],
});
