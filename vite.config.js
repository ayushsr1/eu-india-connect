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
    // ⚡ CLEANED: Removed front-facing token leaking definitions since Yahoo is server-side 
    define: {
      __BUILD_TIME__: JSON.stringify(Date.now()),
    },
    server: {
      watch: {
        // 🛡️ CRUCIAL FIX FOR FLICKERING: Ignored cache mechanisms so data updates never force browser reloads
        ignored: [
          '**/api/**', 
          '**/.env**', 
          '**/db.**', 
          '**/_lib/cache.**', 
          '**/.vercel/**'
        ]
      }
    },
    plugins: [
      react(),
      visualizer({
        open: false,
      }),
      {
        // Routes that are not prerendered fall back to this untouched shell; dist/index.html
        // is later overwritten with the prerendered homepage.
        name: 'spa-shell',
        apply: 'build',
        closeBundle() {
          const index = path.resolve('dist/index.html');
          if (fs.existsSync(index)) fs.copyFileSync(index, path.resolve('dist/shell.html'));
        },
      },
      {
        name: 'api-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const url = new URL(req.url, `https://${req.headers.host || 'localhost'}`);
            if (url.pathname.startsWith('/api/')) {
              const origin = req.headers.origin || '*';
              res.setHeader('Access-Control-Allow-Origin', origin);
              res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
              res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
              res.setHeader('Access-Control-Allow-Credentials', 'true');

              // ⚡ 2. CATCH BROWSER PRE-FLIGHT OPTIONS IMMEDIATELY AND RETURN STATUS 204
              if (req.method === 'OPTIONS') {
                res.statusCode = 204;
                res.end();
                return;
              }
              try {
                const routePath = url.pathname.replace(/^\/+/, '');
                const directHandlerPath = path.join(process.cwd(), routePath + '.js');
                const handlerPath = fs.existsSync(directHandlerPath)
                  ? directHandlerPath
                  : url.pathname.startsWith('/api/translation/')
                    ? path.join(process.cwd(), 'api', 'translation.js')
                  : path.join(process.cwd(), 'api', '_handlers', `${path.basename(routePath)}.js`);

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

                  // Inside your vite.config.js api-middleware plugin configuration block:
                  res.status = (code) => {
                    res.statusCode = code;
                    return res;
                  };

                  res.json = (data) => {
                    if (!res.headersSent) {
                      res.setHeader('Content-Type', 'application/json; charset=utf-8');
                      res.setHeader('X-Content-Type-Options', 'nosniff');
                    }
                    // ⚡ ENHANCED SAFETIES: Prevent object parsing crashes and enforce absolute JSON structural transit
                    const payloadString = typeof data === 'string' ? data : JSON.stringify(data ?? {});
                    res.writeHead(res.statusCode || 200);
                    res.end(payloadString);
                    return res;
                  };

                  res.set = (headerName, headerValue) => {
                    res.setHeader(headerName, headerValue);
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

                const staticFilePath = path.join(process.cwd(), routePath);
                if (fs.existsSync(staticFilePath)) {
                  next();
                  return;
                }

                res.statusCode = 404;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify({ error: 'API route not found' }));
                return;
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
