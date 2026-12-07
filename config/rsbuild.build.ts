import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { hostFederation } from './module-federation.config';

export default defineConfig({
  source: {
    define: {
      'process.env.BACKEND_DOMAIN': JSON.stringify(process.env.BACKEND_DOMAIN),
    },
  },
  mode: 'production',
  targer: 'web',
  appName: 'frontend',
  filename: {
    js: '[name].[contenthash:8].js',
    css: '[name].[contenthash:8].css',
    image: '[name].[contenthash:8][ext]',
  },
  output: {
    distPath: {
      root: 'dist',
    },
  },
  sourceMap: {
    js: 'source-map',
    css: true,
  },
  plugins: [pluginReact(), hostFederation('production')],
});
