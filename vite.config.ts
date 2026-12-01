import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { getAnalytics } from './api/analytics';

// Serve the /api/analytics serverless function in local dev, mirroring the
// Vercel function at api/analytics.ts. Reads env vars from .env files so the
// Vercel token never touches the browser bundle.
function analyticsDevPlugin(): Plugin {
  return {
    name: 'analytics-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/analytics', async (req, res) => {
        const env = loadEnv(server.config.mode, server.config.root, '');
        const url = new URL(req.url ?? '/', 'http://localhost');
        const period = url.searchParams.get('period') ?? '7d';
        const result = await getAnalytics(period, env);
        res.statusCode = result.ok ? 200 : 400;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(result));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), analyticsDevPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'date-fns': path.resolve(__dirname, './node_modules/date-fns/index.js'),
    },
  },
  server: {
    hmr: { host: 'localhost' },
    watch: { usePolling: true },
    port: 3000,
    allowedHosts: ['.ngrok.io', 'localhost', '.loca.lt', '.lhr.life'],
  },
});
