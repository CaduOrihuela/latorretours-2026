// Configuración de Astro: src/ -> dist/
import { defineConfig } from 'astro/config';
import { join } from 'node:path';

// Vista de pruebas en una subruta (por ejemplo GitHub Pages):
//   PATH_PREFIX=/latorretours-2026/sitio/ NOINDEX=1 OUT_DIR=dist-preview npx astro build
// PATH_PREFIX se antepone a todos los enlaces internos (src/middleware.js); con "/" no cambia nada.
// NOINDEX=1 marca las páginas para que no salgan en buscadores (src/lib/helpers.js).

// Lo que el sitio lee del disco al armar las páginas y Astro no vigila por su cuenta: el contenido de los tours (content/),
// los bloques de día y los mapas de ruta. Si cambia algo ahí, la vista local se reinicia sola para mostrarlo.
const WATCHED = ['content', join('src', '_data', 'tourDays.json'), join('public', 'assets', 'maps')];
const watchContent = {
  name: 'watch-content',
  configureServer(server) {
    const root = process.cwd();
    const paths = WATCHED.map((p) => join(root, p));
    server.watcher.add(paths);
    let timer;
    const onChange = (file) => {
      if (!paths.some((p) => file.startsWith(p))) return;
      clearTimeout(timer);
      timer = setTimeout(() => server.restart(), 150);
    };
    server.watcher.on('change', onChange);
    server.watcher.on('add', onChange);
    server.watcher.on('unlink', onChange);
  },
};

export default defineConfig({
  base: process.env.PATH_PREFIX || '/',
  outDir: process.env.OUT_DIR || 'dist',
  // Todas las direcciones terminan en "/" y cada página es una carpeta con su index.html, como en la web actual.
  trailingSlash: 'always',
  build: { format: 'directory' },
  // El HTML sale tal como está escrito en las plantillas, sin quitar espacios (algunos separan palabras o íconos).
  compressHTML: false,
  devToolbar: { enabled: false },
  server: { port: 8080 },
  vite: { plugins: [watchContent] },
});
