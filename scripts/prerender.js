import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";
import { dispatchLocalesToEU } from "./translation.js"; // Adjust the path if needed


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Add this right below your APP_SHELL declaration
const ALL_EXTRACTED_TEXTS = new Set();
const LOCALES_DIR = path.join(__dirname, "../public/locales");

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
    console.warn("\n⚠️ Puppeteer failed to launch.");
    console.warn("⚠️ Skipping static pre-rendering. Deploying as SPA.");
    server.close();
    return;
  }

  // Helper function to process a single route
  const processRoute = async (route) => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 800 });

    try {
      // Changed from networkidle0 to domcontentloaded for instant completion
      await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: "domcontentloaded",
        timeout: 15000,
      });

      // Minimal safe buffer for hydration/rendering
      await new Promise((r) => setTimeout(r, 100));

      const html = await page.evaluate(() => {
        document.querySelectorAll("title").forEach((title) => {
          if (title.textContent === "EU India Connect") {
            title.remove();
          }
        });
        return document.documentElement.outerHTML;
      });

      // 🌟 NEW: Extract clean visible text blocks from this specific route
      const pageTexts = await page.evaluate(() => {
        const textElements = document.querySelectorAll('h1, h2, h3, h4, p, span, a, button, li');
        const collected = [];
        textElements.forEach(el => {
          const text = el.innerText ? el.innerText.trim() : '';
          // Ignore structural code strings, single characters, or huge paragraphs
          if (text.length > 1 && text.length < 500 && !text.includes('\n')) {
            collected.push(text);
          }
        });
        return collected;
      });
      
      // Add this page's text strings to our global master set
      pageTexts.forEach(text => ALL_EXTRACTED_TEXTS.add(text));
      console.log(`📝 Extracted ${pageTexts.length} raw sentences from route: ${route}`);

      let targetFile = route === "/" ? path.join(DIST_DIR, "index.html") : path.join(DIST_DIR, route, "index.html");
      fs.mkdirSync(path.dirname(targetFile), { recursive: true });

      const outputHtml = html.startsWith("<!DOCTYPE") ? html : `<!DOCTYPE html>\n${html}`;
      fs.writeFileSync(targetFile, outputHtml, "utf-8");
      console.log(`✅ Saved prerendered page to: ${targetFile}`);
    } catch (err) {
      console.error(`❌ Failed to prerender ${route}:`, err.message);
    } finally {
      await page.close();
    }
  };

  // Run routes in parallel batches of 5 to avoid overloading memory
  const CONCURRENCY_LIMIT = 5;
  for (let i = 0; i < routes.length; i += CONCURRENCY_LIMIT) {
    const batch = routes.slice(i, i + CONCURRENCY_LIMIT);
    await Promise.all(batch.map((route) => processRoute(route)));
  }

  await browser.close();
  server.close(async () => {
    console.log("🏁 Prerendering complete. Local server shut down.");

    // Convert our collected Set into a clean array
    const absoluteUniqueTexts = [...ALL_EXTRACTED_TEXTS];
    console.log(`✨ Found a grand total of ${absoluteUniqueTexts.length} unique English sentences across your whole site!`);

    if (absoluteUniqueTexts.length === 0) return;

    // Build the clean en.json structure automatically
    const englishSourceStructure = {};
    absoluteUniqueTexts.forEach(text => {
      englishSourceStructure[text] = text; // Key matches the Value for clean fallback reading
    });

    // Save the English source file to your public folder for free tracking
    fs.mkdirSync(LOCALES_DIR, { recursive: true });
    fs.writeFileSync(path.join(LOCALES_DIR, "en.json"), JSON.stringify(englishSourceStructure, null, 2), "utf-8");
    console.log(`💾 Automatically generated public/locales/en.json without changing your code!`);

    // 🌟 2. NEW: Fire the stripped-down EU DGT dispatcher automatically!
    console.log("✈ Initiating automated translation pipeline...");
    await dispatchLocalesToEU(); 
  });
}


prerender().catch((err) => {
  console.error("❌ Prerender script crashed:", err);
  process.exit(1);
});