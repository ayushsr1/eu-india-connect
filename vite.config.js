import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { visualizer } from 'rollup-plugin-visualizer'
import fs from 'fs'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on mode
  const env = loadEnv(mode, process.cwd(), '');
  // Assign to process.env so the handlers can access them
  Object.assign(process.env, env);

  return {
    // ⬇️ ADD THIS DEFINE BLOCK TO EXPOSE THE KEY WITHOUT USING THE VITE_ PREFIX ⬇️
    define: {
      'import.meta.env.VITE_FINNHUB_API_KEY': JSON.stringify(env.VITE_FINNHUB_API_KEY),
      'import.meta.env.FINNHUB_API_KEY': JSON.stringify(env.FINNHUB_API_KEY),
    },
    server: {
      watch: {
        ignored: ['**/api/**', '**/.env**', '**/db.**']
      }
    },
    plugins: [
      react(),
      visualizer({
        open: false,
      }),
      {
        name: 'api-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const url = new URL(req.url, `https://${req.headers.host || 'localhost'}`);
            if (url.pathname.startsWith('/api/')) {
              try {
                const routePath = url.pathname.replace(/^\/+/, '');
                const handlerPath = path.join(process.cwd(), routePath + '.js');

                if (fs.existsSync(handlerPath)) {
                  // Parse request body
                  const body = await new Promise((resolve) => {
                    let chunk = '';
                    req.on('data', (c) => chunk += c);
                    req.on('end', () => {
                      try {
                        resolve(chunk ? JSON.parse(chunk) : {});
                      } catch {
                        resolve({});
                      }
                    });
                  });
                  req.body = body;

                  // Add Vercel helper methods to res
                  res.status = (code) => {
                    res.statusCode = code;
                    return res;
                  };
                  res.json = (data) => {
                    if (!res.headersSent) {
                      res.setHeader('Content-Type', 'application/json');
                    }
                    res.end(JSON.stringify(data));
                    return res;
                  };

                  // Import and execute the handler
                  const fileUrl = 'file://' + handlerPath + '?t=' + Date.now();
                  const handlerModule = await import(fileUrl);
                  const handler = handlerModule.default ?? handlerModule.handler ?? handlerModule;

                  if (typeof handler !== 'function') {
                    const fallbackExport = Object.values(handlerModule).find(value => typeof value === 'function');
                    if (typeof fallbackExport !== 'function') {
                      throw new Error('API handler export is not a function');
                    }
                    await fallbackExport(req, res);
                    return;
                  }

                  await handler(req, res);
                  return;
                }
              } catch (error) {
                console.error('API Middleware Error:', error);
                if (!res.headersSent) {
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ error: error.message || 'Internal Server Error' }));
                }
                return;
              }
            }
            next();
          });
        }
      }
    ],
  }
})
