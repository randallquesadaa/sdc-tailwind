import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import twig from 'vite-plugin-twig-drupal';
import fs from 'node:fs';
import path from 'node:path';

function walkDir(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkDir(full));
    else results.push(full);
  }
  return results;
}

function cssGlobImport() {
  return {
    name: 'css-glob-import',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.css')) return null;
      const dir = path.dirname(id);
      let changed = false;
      const result = code.replace(
        /@import\s+["']([^"']*\*[^"']*)["'];/g,
        (_, pattern) => {
          changed = true;
          const baseDir = path.resolve(dir, pattern.split('*')[0]);
          const files = walkDir(baseDir)
            .filter(f => f.endsWith('.css'))
            .sort();
          return files.map(f => `@import "${f}";`).join('\n');
        }
      );
      return changed ? { code: result } : null;
    },
  };
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    cssGlobImport(),
    tailwindcss(),
    twig({
      namespaces: {
        test: resolve(__dirname, 'components'),
      },
    }),
  ],
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        global: resolve(__dirname, 'src/css/global.css'),
        main: resolve(__dirname, 'src/js/global.js'),
      },
      output: {
        entryFileNames: 'js/[name].js',
        chunkFileNames: 'js/[name]-[hash].js',
        assetFileNames: ({ names }) => {
          const name = names?.[0] ?? '';
          if (name.endsWith('.css')) return 'css/[name][extname]';
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(name)) return 'images/[name][extname]';
          if (/\.(woff2?|eot|ttf|otf)$/.test(name)) return 'fonts/[name][extname]';
          return '[name][extname]';
        },
      },
    },
    sourcemap: true,
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'components'),
    },
  },
});
