import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { moduleFederation } from './module-federation.config';

export default defineConfig({
  mode: 'production',
  output: {
    assetPrefix: 'auto',
    distPath: { root: 'dist' },
    filename: {
      js: '[name].[contenthash:8].js',
      css: '[name].[contenthash:8].css',
      image: '[name].[contenthash:8][ext]',
    },
    sourceMap: { js: 'source-map', css: true },
  },
  moduleFederation,
  tools: { htmlPlugin: { publicPath: '/' } },
  plugins: [pluginReact()],
});
