import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 8080;
const DIST_DIR = path.join(__dirname, "../dist");
const SITEMAP_PATH = path.join(__dirname, "../public/sitemap.xml");
const APP_SHELL = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf-8");

// renderToString puts the page's own <title>, <meta> and <link> tags (from <SEO>/<Helmet>) at the
// very start of its output; they belong in <head>.
const LEADING_HEAD_TAG = /^(?:<title\b[^>]*>[^<]*<\/title>|<(?:meta|link|base)\b[^>]*>)/;

function buildPage(markup) {
  let head = "";
  let body = markup;
  for (let match = LEADING_HEAD_TAG.exec(body); match; match = LEADING_HEAD_TAG.exec(body)) {
    head += match[0];
    body = body.slice(match[0].length);
  }
  const shell = head.includes("<title") ? APP_SHELL.replace(/<title\b[^>]*>[^<]*<\/title>\s*/, "") : APP_SHELL;
  // Replacer functions, so "$" sequences in page text are not treated as replacement patterns.
  return shell
    .replace("</head>", () => `${head}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

function writePage(route, html) {
  const targetFile = route === "/" ? path.join(DIST_DIR, "index.html") : path.join(DIST_DIR, route, "index.html");
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, "utf-8");
}

// 1. Get all routes from sitemap.xml
function getRoutes() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error(`Sitemap not found at: ${SITEMAP_PATH}`);
    process.exit(1);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, "utf-8");
  const locs = [];
  const regex = /<loc>https?:\/\/euindiaconnect\.com([^<]*)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    let route = match[1].trim();
    if (!route.startsWith("/")) {
      route = "/" + route;
    }
    // Normalize trailing slash if any (but keep root as "/")
    if (route.endsWith("/") && route.length > 1) {
      route = route.slice(0, -1);
    }
    locs.push(route);
  }
  // Deduplicate and filter empty/invalid routes
  return [...new Set(locs)].filter(Boolean);
}

// 2. Start a simple static file server for dist directory
function startServer() {
  const server = http.createServer((req, res) => {
    let safePath = decodeURI(req.url.split("?")[0]);
    let filePath = path.join(DIST_DIR, safePath);

    // If directory, point to index.html
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    // SPA routing fallback
    if (!fs.existsSync(filePath)) {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(APP_SHELL);
      return;
    }

    let ext = path.extname(filePath);
    let contentType = "text/html";
    if (ext === ".js") contentType = "application/javascript";
    else if (ext === ".css") contentType = "text/css";
    else if (ext === ".json") contentType = "application/json";
    else if (ext === ".png") contentType = "image/png";
    else if (ext === ".jpg" || ext === ".jpeg") contentType = "image/jpeg";
    else if (ext === ".svg") contentType = "image/svg+xml";
    else if (ext === ".ico") contentType = "image/x-icon";
    else if (ext === ".woff2") contentType = "font/woff2";
    else if (ext === ".woff") contentType = "font/woff";
    else if (ext === ".webp") contentType = "image/webp";

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end(`Error loading ${safePath}`);
      } else {
        res.writeHead(200, { "Content-Type": contentType });
        res.end(data);
      }
    });
  });

  return new Promise((resolve) => {
    server.listen(PORT, () => {
      console.log(`💻 Local preview server running at http://localhost:${PORT}`);
      resolve(server);
    });
  });
}

// 3. Prerender all routes in parallel batches
async function prerender() {
  const routes = getRoutes();
  console.log(`🔎 Found ${routes.length} routes to prerender:`, routes);

  const server = await startServer();
  let browser;
  try {
    const executablePath = await chromium.executablePath();
    browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath: executablePath,
      headless: chromium.headless,
    });
  } catch (launchErr) {
    console.warn("\n⚠️ Puppeteer failed to launch:", launchErr);
    console.warn("⚠️ Skipping static pre-rendering. Deploying as SPA.");
    server.close();
    return;
  }

  // Helper function to process a single route
  const processRoute = async (route) => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    try {
      // Only the app's own files are needed to render; ads, LinkedIn and analytics would only slow this down.
      await page.setRequestInterception(true);
      page.on("request", (req) => {
        const url = req.url();
        if (url.startsWith(`http://localhost:${PORT}/`) || url.startsWith("data:") || url.startsWith("blob:")) req.continue();
        else req.abort();
      });
      page.on("pageerror", (err) => console.warn(`⚠️ ${route}: ${err.message}`));

      // Tells src/main.jsx to server-render the page into window.__PRERENDER_HTML__ instead of mounting it.
      await page.evaluateOnNewDocument(() => {
        window.__PRERENDER__ = true;
      });
      await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: "domcontentloaded",
        timeout: 15000,
      });
      await page.waitForFunction(() => window.__PRERENDER_HTML__ !== undefined || window.__PRERENDER_ERROR__ !== undefined, {
        timeout: 15000,
      });

      const { markup, error } = await page.evaluate(() => ({
        markup: window.__PRERENDER_HTML__,
        error: window.__PRERENDER_ERROR__,
      }));
      if (error) throw new Error(error);

      writePage(route, buildPage(markup));
      console.log(`✅ Prerendered ${route}`);
    } catch (err) {
      // Still serve the route (rendered in the browser) rather than letting it fall through to the 404 page.
      writePage(route, APP_SHELL);
      console.error(`❌ Failed to prerender ${route}, wrote the app shell instead:`, err.message);
      failures.push(route);
    } finally {
      await page.close();
    }
  };

  // Run routes in parallel batches of 5 to avoid overloading memory
  const CONCURRENCY_LIMIT = 5;
  const failures = [];
  for (let i = 0; i < routes.length; i += CONCURRENCY_LIMIT) {
    const batch = routes.slice(i, i + CONCURRENCY_LIMIT);
    await Promise.all(batch.map((route) => processRoute(route)));
  }
  if (failures.length) console.error(`❌ ${failures.length} of ${routes.length} routes were not prerendered:`, failures);

  await browser.close();
  server.close(() => {
    console.log("🏁 Prerendering complete. Local server shut down.");
  });
}


prerender().catch((err) => {
  console.error("❌ Prerender script crashed:", err);
  process.exit(1);
});