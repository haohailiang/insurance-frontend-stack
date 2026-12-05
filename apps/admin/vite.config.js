import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import AutoImport from 'unplugin-auto-import/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';

function compressPlugin() {
  return {
    name: 'xinzhi-compress',
    apply: 'build',
    closeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(outDir)) return;
      const walk = (dir) =>
        fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
          const full = path.join(dir, entry.name);
          return entry.isDirectory() ? walk(full) : [full];
        });
      for (const file of walk(outDir)) {
        if (!/\.(js|css|html)$/.test(file)) continue;
        const buffer = fs.readFileSync(file);
        fs.writeFileSync(`${file}.gz`, zlib.gzipSync(buffer, { level: 9 }));
        fs.writeFileSync(`${file}.br`, zlib.brotliCompressSync(buffer));
      }
    }
  };
}

function cdnPlugin(enabled) {
  return {
    name: 'xinzhi-cdn',
    transformIndexHtml(html) {
      if (!enabled) return html;
      const scripts = [
        '<script src="https://unpkg.com/vue@3.4.38/dist/vue.global.prod.js"></script>',
        '<script src="https://unpkg.com/vue-router@4.4.5/dist/vue-router.global.prod.js"></script>',
        '<script src="https://unpkg.com/element-plus@2.8.8/dist/index.full.min.js"></script>',
        '<link rel="stylesheet" href="https://unpkg.com/element-plus@2.8.8/dist/index.css" />'
      ].join('\n    ');
      return html.replace('<!-- CDN_PLACEHOLDER -->', scripts);
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const useCdn = env.VITE_USE_CDN === '1';

  const base = env.VITE_GITHUB_PAGES === '1' ? '/insurance-frontend-stack/' : '/';

  return {
    base,
    plugins: [
      vue(),
      AutoImport({ resolvers: [ElementPlusResolver()] }),
      Components({ resolvers: [ElementPlusResolver()] }),
      compressPlugin(),
      cdnPlugin(useCdn)
    ],
    resolve: {
      alias: {
        '@portfolio/shared': fileURLToPath(
          new URL('../../packages/shared/index.js', import.meta.url)
        ),
        '@portfolio/lowcode': fileURLToPath(
          new URL('../../packages/lowcode/src/index.js', import.meta.url)
        )
      }
    },
    build: {
      target: 'es2020',
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        external: useCdn ? ['vue', 'vue-router', 'element-plus'] : [],
        output: {
          globals: { vue: 'Vue', 'vue-router': 'VueRouter', 'element-plus': 'ElementPlus' },
          manualChunks(id) {
            if (id.includes('node_modules/element-plus') || id.includes('@element-plus'))
              return 'element-plus';
            if (id.includes('node_modules/vue') || id.includes('node_modules/@vue'))
              return 'vue-vendor';
            if (id.includes('node_modules')) return 'vendor';
          }
        }
      }
    },
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': {
          target: env.VITE_API_TARGET || 'http://localhost:3001',
          changeOrigin: true
        }
      }
    }
  };
});
