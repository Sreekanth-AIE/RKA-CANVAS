import path from 'node:path';
import { normalizePath, type Plugin } from 'vite';
import { loadContent } from './load';

const NAME = 'virtual:content';
const RESOLVED = `\0${NAME}`;

/** Turns the Markdown files in content/ into the module "virtual:content" while the site is built. */
export function contentPlugin(): Plugin {
  let root = process.cwd();
  return {
    name: 'content',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === NAME ? RESOLVED : undefined;
    },
    load(id) {
      if (id !== RESOLVED) return undefined;
      return Object.entries(loadContent(root))
        .map(([key, value]) => `export const ${key} = ${JSON.stringify(value)};`)
        .join('\n');
    },
    // While developing: saving, adding or removing a content file reloads the page.
    configureServer(server) {
      const contentDir = normalizePath(path.join(root, 'content')) + '/';
      server.watcher.add(contentDir);
      server.watcher.on('all', (_event, file) => {
        if (!normalizePath(file).startsWith(contentDir)) return;
        const module = server.moduleGraph.getModuleById(RESOLVED);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}
