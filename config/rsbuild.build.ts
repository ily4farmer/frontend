import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import CompressionPlugin from 'compression-webpack-plugin';

// Docs: https://rsbuild.rs/config/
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
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [
        new CompressionPlugin({
          algorithm: 'gzip',
          test: /\.(js|css|html|svg)$/i,
          filename: '[path][base].gz',
          deleteOriginalAssets: false,
          minRatio: Infinity,
        }),
      ],
    },
  },
});
