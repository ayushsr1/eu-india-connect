import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

import { dispatchLocalesToEU } from "./translation.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.join(__dirname, "../dist");
const LOCALES_DIR = path.join(__dirname, "../public/locales");
const SITEMAP_PATH = path.join(__dirname, "../public/sitemap.xml");

const PORT = 8080;

const ALL_EXTRACTED_TEXTS = new Set();

const APP_SHELL = fs.readFileSync(
  path.join(DIST_DIR, "index.html"),
  "utf-8"
);


// --------------------------------------------------
// 1. Get routes from sitemap.xml
// --------------------------------------------------

function getRoutes() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`Sitemap not found: ${SITEMAP_PATH}`);
  }

  const xml = fs.readFileSync(SITEMAP_PATH, "utf-8");

  const regex =
    /<loc>\s*https?:\/\/(?:www\.)?euindiaconnect\.com([^<]*)<\/loc>/gi;

  const routes = [];

  let match;

  while ((match = regex.exec(xml)) !== null) {
    let route = match[1].trim();

    route = route.split("?")[0].split("#")[0];

    if (!route.startsWith("/")) {
      route = `/${route}`;
    }

    if (route.length > 1 && route.endsWith("/")) {
      route = route.slice(0, -1);
    }

    routes.push(route);
  }

  const uniqueRoutes = [...new Set(routes)];

  console.log(
    `🔎 Found ${uniqueRoutes.length} routes to prerender`
  );

  console.log(uniqueRoutes);

  if (uniqueRoutes.length === 0) {
    throw new Error(
      "No routes found in sitemap.xml"
    );
  }

  return uniqueRoutes;
}


// --------------------------------------------------
// 2. Static server
// --------------------------------------------------

function startServer() {
  const server = http.createServer((req, res) => {
    try {
      const url = new URL(
        req.url,
        `http://localhost:${PORT}`
      );

      let requestPath = decodeURIComponent(
        url.pathname
      );

      requestPath = path.normalize(requestPath);

      let filePath = path.join(
        DIST_DIR,
        requestPath
      );

      if (
        fs.existsSync(filePath) &&
        fs.statSync(filePath).isDirectory()
      ) {
        filePath = path.join(
          filePath,
          "index.html"
        );
      }

      // SPA fallback
      if (!fs.existsSync(filePath)) {
        res.writeHead(200, {
          "Content-Type":
            "text/html; charset=utf-8",
        });

        res.end(APP_SHELL);
        return;
      }

      const ext = path
        .extname(filePath)
        .toLowerCase();

      const contentTypes = {
        ".html": "text/html; charset=utf-8",
        ".js": "application/javascript",
        ".css": "text/css",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".svg": "image/svg+xml",
        ".ico": "image/x-icon",
        ".woff": "font/woff",
        ".woff2": "font/woff2",
        ".webp": "image/webp",
      };

      const contentType =
        contentTypes[ext] ||
        "application/octet-stream";

      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500);
          res.end(
            `Error loading ${requestPath}`
          );
          return;
        }

        res.writeHead(200, {
          "Content-Type": contentType,
        });

        res.end(data);
      });

    } catch (err) {
      res.writeHead(500);
      res.end("Internal server error");
    }
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);

    server.listen(PORT, () => {
      console.log(
        `💻 Local preview server running at http://localhost:${PORT}`
      );

      resolve(server);
    });
  });
}


// --------------------------------------------------
// 3. Extract visible English text
// --------------------------------------------------

async function extractPageTexts(page) {
  return page.evaluate(() => {
    const elements = document.querySelectorAll(
      "h1, h2, h3, h4, p, span, a, button, li"
    );

    const texts = [];

    elements.forEach((el) => {
      const text = el.innerText?.trim() || "";

      if (
        text.length > 1 &&
        text.length < 500 &&
        !text.includes("\n")
      ) {
        texts.push(text);
      }
    });

    return texts;
  });
}


// --------------------------------------------------
// 4. Prerender
// --------------------------------------------------

async function prerender() {
  const routes = getRoutes();

  const server = await startServer();

  let browser;

  try {
    const executablePath =
      await chromium.executablePath();

    browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: chromium.defaultViewport,
      executablePath,
      headless: chromium.headless,
    });

    console.log("🚀 Puppeteer started");

  } catch (err) {
    console.warn(
      "⚠️ Puppeteer failed to launch."
    );

    console.warn(
      "⚠️ Skipping prerendering."
    );

    await new Promise((resolve) =>
      server.close(resolve)
    );

    return;
  }


  // ------------------------------------------------
  // Process one route
  // ------------------------------------------------

  const processRoute = async (route) => {
    const page = await browser.newPage();

    try {
      await page.setViewport({
        width: 1200,
        height: 800,
      });

      const url =
        `http://localhost:${PORT}${route}`;

      console.log(
        `🌐 Rendering ${url}`
      );

      await page.goto(url, {
        waitUntil: "domcontentloaded",
        timeout: 15000,
      });

      // Allow React to finish rendering
      await new Promise((resolve) =>
        setTimeout(resolve, 500)
      );


      // --------------------------------------------
      // Extract English text
      // --------------------------------------------

      const pageTexts =
        await extractPageTexts(page);

      pageTexts.forEach((text) => {
        ALL_EXTRACTED_TEXTS.add(text);
      });

      console.log(
        `📝 ${route}: ${pageTexts.length} texts`
      );


      // --------------------------------------------
      // Get final rendered HTML
      // --------------------------------------------

      const html = await page.evaluate(() => {
        document
          .querySelectorAll("title")
          .forEach((title) => {
            if (
              title.textContent?.trim() ===
              "EU India Connect"
            ) {
              title.remove();
            }
          });

        return document.documentElement.outerHTML;
      });


      // --------------------------------------------
      // Save prerendered HTML
      // --------------------------------------------

      const targetFile =
        route === "/"
          ? path.join(
              DIST_DIR,
              "index.html"
            )
          : path.join(
              DIST_DIR,
              route.replace(/^\/+/, ""),
              "index.html"
            );

      fs.mkdirSync(
        path.dirname(targetFile),
        { recursive: true }
      );

      const outputHtml =
        html.startsWith("<!DOCTYPE")
          ? html
          : `<!DOCTYPE html>\n${html}`;

      fs.writeFileSync(
        targetFile,
        outputHtml,
        "utf-8"
      );

      console.log(
        `✅ Saved ${targetFile}`
      );

    } catch (err) {
      console.error(
        `❌ Failed to prerender ${route}:`,
        err.message
      );

    } finally {
      await page.close();
    }
  };


  // ------------------------------------------------
  // 5. Process routes in batches
  // ------------------------------------------------

  const CONCURRENCY_LIMIT = 5;

  for (
    let i = 0;
    i < routes.length;
    i += CONCURRENCY_LIMIT
  ) {
    const batch = routes.slice(
      i,
      i + CONCURRENCY_LIMIT
    );

    await Promise.all(
      batch.map(processRoute)
    );
  }


  // ------------------------------------------------
  // 6. Close browser/server
  // ------------------------------------------------

  await browser.close();

  await new Promise((resolve) =>
    server.close(resolve)
  );

  console.log(
    "🏁 Prerendering complete."
  );


  // ------------------------------------------------
  // 7. Generate en.json
  // ------------------------------------------------

  const uniqueTexts =
    [...ALL_EXTRACTED_TEXTS];

  console.log(
    `✨ Found ${uniqueTexts.length} unique English texts`
  );

  if (uniqueTexts.length === 0) {
    throw new Error(
      "No English text was extracted."
    );
  }

  const englishSourceStructure = {};

  for (const text of uniqueTexts) {
    englishSourceStructure[text] = text;
  }

  fs.mkdirSync(
    LOCALES_DIR,
    { recursive: true }
  );

  const englishLocalePath =
    path.join(
      LOCALES_DIR,
      "en.json"
    );

  fs.writeFileSync(
    englishLocalePath,
    JSON.stringify(
      englishSourceStructure,
      null,
      2
    ),
    "utf-8"
  );

  console.log(
    `💾 Generated ${englishLocalePath}`
  );


  // ------------------------------------------------
  // 8. Send English strings to eTranslation
  // ------------------------------------------------

  console.log(
    "✈️ Starting EU eTranslation pipeline..."
  );

  await dispatchLocalesToEU();

  console.log(
    "✅ EU translation pipeline finished."
  );
}


// --------------------------------------------------
// Run
// --------------------------------------------------

prerender().catch((err) => {
  console.error(
    "❌ Prerender script crashed:",
    err
  );

  process.exit(1);
});