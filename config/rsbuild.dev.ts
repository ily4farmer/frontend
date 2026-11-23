import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  mode: 'development',
  targer: 'web',
  server: {
    host: '127.0.0.1',
    port: 3000,
    open: true,
  },
  sourceMap: {
    js: 'cheap-module-source-map',
    css: true,
  },
  plugins: [pluginReact()],
});
