import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { VantResolver } from 'unplugin-vue-components/resolvers';
import {
  ok,
  fail,
  ERROR_CODES,
  menusForRole,
  dashboardSummary,
  PERMISSION_CODES
} from '@portfolio/shared';

function mockApiPlugin(enabled) {
  return {
    name: 'xinzhi-mock-api',
    apply: 'serve',
    configureServer(server) {
      if (!enabled) return;
      server.middlewares.use('/api', (req, res, next) => {
        const url = new URL(req.url || '/', 'http://localhost');
        const send = (payload, status = 200) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(payload));
        };
        const token = String(req.headers.authorization || '');
        if (url.pathname === '/auth/login')
          return send(ok({ token: 'mock.h5.token', userInfo: { name: 'H5 用户', role: 'admin' } }));
        if (url.pathname !== '/health' && !token)
          return send(fail(ERROR_CODES.UNAUTHORIZED, '未登录'), 401);

        if (url.pathname === '/health') return send(ok({ status: 'mock' }));
        if (url.pathname === '/auth/menus') return send(ok(menusForRole('admin')));
        if (url.pathname === '/auth/permissions') return send(ok(PERMISSION_CODES.admin));
        if (url.pathname === '/dashboard') return dashboardSummary().then((data) => send(ok(data)));
        if (url.pathname === '/claim/report') return send(ok({ accepted: true }));
        if (url.pathname.startsWith('/claim/upload/chunk'))
          return send(ok({ index: Number(url.searchParams.get('index')) }));
        return next();
      });
    }
  };
}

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

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      vue(),
      Components({ resolvers: [VantResolver()] }),
      mockApiPlugin(env.VITE_USE_MOCK !== '0'),
      compressPlugin()
    ],
    resolve: {
      alias: {
        '@portfolio/shared': fileURLToPath(
          new URL('../../packages/shared/index.js', import.meta.url)
        )
      }
    },
    build: {
      target: 'es2018',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/vant')) return 'vant-vendor';
            if (id.includes('node_modules/vue') || id.includes('node_modules/@vue'))
              return 'vue-vendor';
          }
        }
      }
    },
    server: {
      port: 5174,
      strictPort: true,
      proxy:
        env.VITE_USE_MOCK === '0'
          ? {
              '/api': { target: env.VITE_API_TARGET || 'http://localhost:3001', changeOrigin: true }
            }
          : undefined
    }
  };
});
