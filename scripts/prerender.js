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

// 3. Prerender all routes
async function prerender() {
  const routes = getRoutes();
  console.log(`🔎 Found ${routes.length} routes to prerender:`, routes);

  const server = await startServer();
  let browser;
  try {
    // Optional configuration for local development vs Vercel
    const executablePath = await chromium.executablePath();

    browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath: executablePath,
      headless: chromium.headless,
    });
  } catch (launchErr) {
    console.warn("\n⚠️ Puppeteer failed to launch.");
    console.warn("⚠️ Skipping static pre-rendering. The site will deploy as a fully functional client-side Single-Page Application (SPA).");
    console.warn("Original launch error:", launchErr.message);
    server.close(() => {
      console.log("🏁 Closed preview server. Build proceeding successfully.");
    });
    return;
  }

  for (const route of routes) {
    console.log(`🌐 Prerendering ${route}...`);
    const page = await browser.newPage();
    
    // Set viewport
    await page.setViewport({ width: 1200, height: 800 });

    try {
      await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: "networkidle0",
        timeout: 30000,
      });

      // Wait a moment extra for any state updates / animations / dynamic components
      await new Promise((r) => setTimeout(r, 500));

      const html = await page.evaluate(() => {
        // Keep the fallback title for client-side loads, but omit it from prerendered pages.
        document.querySelectorAll("title").forEach((title) => {
          if (title.textContent === "EU India Connect") {
            title.remove();
          }
        });

        // Return full document HTML
        return document.documentElement.outerHTML;
      });

      // Format target file path
      let targetFile;
      if (route === "/") {
        targetFile = path.join(DIST_DIR, "index.html");
      } else {
        targetFile = path.join(DIST_DIR, route, "index.html");
      }

      // Ensure directory exists
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });

      // Save pre-rendered HTML (add doctype if missing)
      const outputHtml = html.startsWith("<!DOCTYPE") ? html : `<!DOCTYPE html>\n${html}`;
      fs.writeFileSync(targetFile, outputHtml, "utf-8");
      console.log(`✅ Saved prerendered page to: ${targetFile}`);
    } catch (err) {
      console.error(`❌ Failed to prerender ${route}:`, err);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  server.close(() => {
    console.log("🏁 Prerendering complete. Local server shut down.");
  });
}

prerender().catch((err) => {
  console.error("❌ Prerender script crashed:", err);
  process.exit(1);
});