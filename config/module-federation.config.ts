import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import packageJson from '../package.json' with { type: 'json' };

export function hostFederation() {
  return pluginModuleFederation({
    name: 'host',
    shared: {
      react: {
        singleton: true,
        requiredVersion: packageJson.dependencies.react,
        strictVersion: true,
      },
      'react-dom': {
        singleton: true,
        requiredVersion: packageJson.dependencies['react-dom'],
        strictVersion: true,
      },
      'react-router': {
        singleton: true,
        requiredVersion: packageJson.dependencies['react-router'],
        strictVersion: true,
      },
      antd: {
        singleton: true,
        requiredVersion: packageJson.dependencies.antd,
        strictVersion: true,
      },
      '@ant-design/icons': {
        singleton: true,
        requiredVersion: packageJson.dependencies['@ant-design/icons'],
        strictVersion: true,
      },
      '@fontsource-variable/inter': {
        singleton: true,
        requiredVersion: packageJson.dependencies['@fontsource-variable/inter'],
        strictVersion: true,
      },
    },
    shareStrategy: 'loaded-first',
    manifest: true,
    dts: false,
  });
}
