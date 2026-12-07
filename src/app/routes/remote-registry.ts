import { RouteUrl } from '@/shared/routes';

export interface RemoteRegistration {
  name: string;
  entry: string;
  mountPath: string;
  expose: string;
}

const remoteName = /^[a-z][a-z0-9-]*$/;
const mountPath = /^\/[a-z][a-z0-9-]*$/;
const exposeName = /^[\w-]+(?:\/[\w-]+)*$/;
const reservedPaths = new Set([...Object.values(RouteUrl), '/api']);
const loopbackHosts = new Set(['127.0.0.1', 'localhost', '[::1]']);

function resolveManifest(entry: string): string {
  const url = new URL(entry, window.location.origin);
  const localDevelopment =
    import.meta.env.DEV && url.protocol === 'http:' && loopbackHosts.has(url.hostname);
  const deployedRemote =
    url.origin === window.location.origin && url.pathname.startsWith('/_remotes/');

  if (
    (!localDevelopment && !deployedRemote) ||
    !url.pathname.endsWith('/mf-manifest.json') ||
    url.username ||
    url.password
  ) {
    throw new Error('В реестре указан недопустимый адрес манифеста');
  }

  return url.href;
}

function readRegistration(value: unknown, index: number): RemoteRegistration {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('name' in value) ||
    typeof value.name !== 'string' ||
    !remoteName.test(value.name) ||
    value.name === 'host' ||
    !('entry' in value) ||
    typeof value.entry !== 'string' ||
    !('mountPath' in value) ||
    typeof value.mountPath !== 'string' ||
    !mountPath.test(value.mountPath) ||
    reservedPaths.has(value.mountPath) ||
    !('expose' in value) ||
    typeof value.expose !== 'string' ||
    !exposeName.test(value.expose)
  ) {
    throw new Error(`Недопустимая запись в реестре микрофронтендов: ${index + 1}`);
  }

  return {
    name: value.name,
    entry: resolveManifest(value.entry),
    mountPath: value.mountPath,
    expose: value.expose,
  };
}

export async function loadRemoteRegistry(): Promise<RemoteRegistration[]> {
  const response = await fetch('/mf-remotes.json', {
    cache: 'no-store',
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) {
    throw new Error(`Реестр микрофронтендов недоступен. HTTP ${response.status}`);
  }

  const registry: unknown = await response.json();
  if (!Array.isArray(registry)) {
    throw new Error('Реестр микрофронтендов должен содержать массив записей');
  }

  const remotes = registry.map(readRegistration);
  const names = new Set(remotes.map(remote => remote.name));
  const paths = new Set(remotes.map(remote => remote.mountPath));
  if (names.size !== remotes.length || paths.size !== remotes.length) {
    throw new Error('Имена и пути микрофронтендов должны быть уникальными');
  }

  return remotes;
}
