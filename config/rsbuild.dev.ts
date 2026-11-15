import { defineConfig, rspack } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  mode: 'development',
  targer: 'web',
  server: {
    port: 3000,
    open: true,
  },
  sourceMap: {
    js: 'cheap-module-source-map',
    css: true,
  },
  plugins: [pluginReact()],
});
