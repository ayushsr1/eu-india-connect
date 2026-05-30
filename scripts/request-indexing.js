import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { google } from 'googleapis';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Constants
const SITE_DOMAIN = 'https://euindiaconnect.com';
const SITEMAP_PATH = path.join(__dirname, '../public/sitemap.xml');
const REQUEST_DELAY_MS = 1000; // 1-second delay between calls

// Helper: Sleep utility
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper: Parse sitemap.xml to extract active URLs
function parseSitemap() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error(`❌ Sitemap file not found at: ${SITEMAP_PATH}`);
    return [];
  }

  const content = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urls = [];
  const regex = /<loc>(.*?)<\/loc>/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    urls.push(match[1].trim());
  }

  return urls;
}

// Helper: Normalize URL to relative path (e.g. "https://domain.com/about" -> "/about")
function getRelativePath(urlStr) {
  try {
    const url = new URL(urlStr);
    let pathname = url.pathname;
    // Remove trailing slash if present (except for root '/')
    if (pathname.length > 1 && pathname.endsWith('/')) {
      pathname = pathname.slice(0, -1);
    }
    return pathname;
  } catch (err) {
    // If it's already a relative path
    let pathname = urlStr;
    if (!pathname.startsWith('/')) {
      pathname = '/' + pathname;
    }
    if (pathname.length > 1 && pathname.endsWith('/')) {
      pathname = pathname.slice(0, -1);
    }
    return pathname;
  }
}

// Helper: Map file path to its route/URL path
function mapFileToUrl(filePath) {
  const normPath = filePath.replace(/\\/g, '/').trim();
  if (!normPath) return null;

  // If the file is not in the src folder (e.g., config files, public folder files, root dependencies),
  // a change might impact the entire site. We mark it as 'ALL'.
  if (!normPath.startsWith('src/')) {
    return 'ALL';
  }

  // 1. Pages directory
  if (normPath.startsWith('src/pages/')) {
    let relPath = normPath.substring('src/pages/'.length);
    relPath = relPath.replace(/\.[a-z0-9]+$/, ''); // Remove extension

    if (relPath.endsWith('/index')) {
      relPath = relPath.substring(0, relPath.length - '/index'.length);
    }

    const lowerRel = relPath.toLowerCase();
    if (lowerRel === 'home' || lowerRel === 'index') return '/';

    // Special routes configured in App.jsx
    if (lowerRel === 'home/fta-2026') return '/fta-2026';
    if (lowerRel === 'home/tradedata') return '/tradedata';
    if (lowerRel === 'home/chambers') return '/chambers';

    return '/' + lowerRel;
  }

  // 2. Content directory
  if (normPath.startsWith('src/content/')) {
    let relPath = normPath.substring('src/content/'.length);
    relPath = relPath.replace(/\.[a-z0-9]+$/, '');
    const lowerRel = relPath.toLowerCase();

    if (lowerRel.startsWith('home/')) {
      if (lowerRel.includes('fta')) return '/fta-2026';
      if (lowerRel.includes('trade')) return '/tradedata';
      if (lowerRel.includes('chamber')) return '/chambers';
      return '/';
    }

    return '/' + lowerRel;
  }

  // 3. Page-specific Section Components
  if (normPath.startsWith('src/components/sections/')) {
    // E.g., src/components/sections/talent-and-innovation/industrial-tech-innovation/TechProtection.jsx
    const relPath = normPath.substring('src/components/sections/'.length);
    const parts = relPath.split('/');
    if (parts.length >= 2) {
      const category = parts[0].toLowerCase();
      const pageName = parts[1].toLowerCase();
      return `/${category}/${pageName}`;
    }
  }

  // Common components, UI elements, layouts, styling, or state changes affect the entire app.
  return 'ALL';
}

// Main function
async function main() {
  console.log('🚀 Running Search Console Indexing Request Pipeline...');

  const isDryRun = process.env.DRY_RUN === 'true';
  if (isDryRun) {
    console.log('🧪 DRY RUN MODE ENABLED. No API calls will be made to Google.');
  }

  // 1. Read active sitemap URLs
  const activeSitemapUrls = parseSitemap();
  if (activeSitemapUrls.length === 0) {
    console.log('⚠️ No URLs found in the sitemap. Exiting.');
    return;
  }
  console.log(`ℹ️ Parsed ${activeSitemapUrls.length} active URLs from sitemap.xml`);

  // Create a fast lookup map for relative paths
  const relativeToAbsoluteMap = new Map();
  activeSitemapUrls.forEach(url => {
    relativeToAbsoluteMap.set(getRelativePath(url), url);
  });

  // 2. Get Git Diff of modified and deleted files in the last commit
  let modifiedFiles = [];
  let deletedFiles = [];
  let fetchAll = false;

  try {
    // Find modified/added files
    const modifiedOutput = execSync('git diff --name-only HEAD~1 HEAD').toString();
    modifiedFiles = modifiedOutput.split('\n').map(f => f.trim()).filter(Boolean);

    // Find deleted files
    const deletedOutput = execSync('git diff --diff-filter=D --name-only HEAD~1 HEAD').toString();
    deletedFiles = deletedOutput.split('\n').map(f => f.trim()).filter(Boolean);

    console.log(`ℹ️ Git Diff detected: ${modifiedFiles.length} modified/added files, ${deletedFiles.length} deleted files.`);
  } catch (err) {
    console.log('⚠️ Could not run git diff (this is normal if running locally outside git, or shallow clone on CI).');
    console.log('ℹ️ Defaulting to checking all sitemap URLs.');
    fetchAll = true;
  }

  // 3. Map changed files to target URLs
  const urlsToUpdate = new Set();
  const urlsToDelete = new Set();

  if (fetchAll) {
    activeSitemapUrls.forEach(url => urlsToUpdate.add(url));
  } else {
    // Handle modified/added files
    for (const file of modifiedFiles) {
      const urlMapping = mapFileToUrl(file);
      if (urlMapping === 'ALL') {
        console.log(`🔄 Shared resource changed: "${file}". Requesting indexing for ALL sitemap URLs.`);
        activeSitemapUrls.forEach(url => urlsToUpdate.add(url));
        break; // No need to process other files since we're updating all
      } else if (urlMapping) {
        const absUrl = relativeToAbsoluteMap.get(urlMapping);
        if (absUrl) {
          urlsToUpdate.add(absUrl);
        } else {
          // If a new page file is added but sitemap isn't updated yet, still attempt to request indexing for it
          urlsToUpdate.add(`${SITE_DOMAIN}${urlMapping}`);
        }
      }
    }

    // Handle deleted files
    for (const file of deletedFiles) {
      const urlMapping = mapFileToUrl(file);
      if (urlMapping && urlMapping !== 'ALL') {
        const absUrl = `${SITE_DOMAIN}${urlMapping}`;
        // Only request URL_DELETED if it is no longer in the active sitemap
        if (!relativeToAbsoluteMap.has(urlMapping)) {
          urlsToDelete.add(absUrl);
        }
      }
    }
  }

  // Print execution summary
  console.log('\n📋 Target URL Summary:');
  console.log(`   👉 URLs to Update (${urlsToUpdate.size}):`, Array.from(urlsToUpdate));
  console.log(`   👉 URLs to Delete (${urlsToDelete.size}):`, Array.from(urlsToDelete));
  console.log('');

  const totalRequests = urlsToUpdate.size + urlsToDelete.size;
  if (totalRequests === 0) {
    console.log('✅ No pages changed. No indexing requests needed.');
    return;
  }

  // 4. Authenticate with Google Indexing API
  let indexingClient = null;
  if (!isDryRun) {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY;

    if (clientId && clientSecret && refreshToken) {
      // Option A: User OAuth2 Authentication (Bypasses Service Account GSC Bug)
      try {
        const auth = new google.auth.OAuth2(clientId, clientSecret);
        auth.setCredentials({
          refresh_token: refreshToken,
        });
        indexingClient = google.indexing({
          version: 'v3',
          auth,
        });
        console.log('🔒 Authenticated successfully using Google User OAuth2 Account.');
      } catch (err) {
        console.error('❌ Failed to authenticate with Google User OAuth2 credentials:', err.message);
        process.exit(1);
      }
    } else if (clientEmail && privateKey) {
      // Option B: Service Account Authentication
      try {
        const auth = new google.auth.GoogleAuth({
          credentials: {
            client_email: clientEmail,
            private_key: privateKey.replace(/\\n/g, '\n'),
          },
          scopes: ['https://www.googleapis.com/auth/indexing'],
        });
        indexingClient = google.indexing({
          version: 'v3',
          auth,
        });
        console.log('🔒 Authenticated successfully with Google APIs Service Account.');
      } catch (err) {
        console.error('❌ Failed to authenticate with Google Service Account keys:', err.message);
        process.exit(1);
      }
    } else {
      console.error('❌ Error: Missing Google authentication credentials.');
      console.log('\nYou must provide either:');
      console.log('👉 OPTION A (Google User OAuth2 - Recommended):');
      console.log('   - GOOGLE_CLIENT_ID');
      console.log('   - GOOGLE_CLIENT_SECRET');
      console.log('   - GOOGLE_REFRESH_TOKEN');
      console.log('\n👉 OPTION B (GCP Service Account):');
      console.log('   - GOOGLE_CLIENT_EMAIL');
      console.log('   - GOOGLE_PRIVATE_KEY');
      console.log('\n💡 To test locally, you can run the script with DRY_RUN=true: "DRY_RUN=true npm run request-indexing"');
      process.exit(1);
    }
  }

  // 5. Submit requests sequentially with delays
  let processedCount = 0;
  let successCount = 0;
  let failCount = 0;

  // Process Updates
  for (const url of urlsToUpdate) {
    processedCount++;
    console.log(`[${processedCount}/${totalRequests}] Requesting index update for: ${url}`);
    
    if (isDryRun) {
      console.log(`   🧪 [DRY RUN] Would request URL_UPDATED for: ${url}`);
      successCount++;
    } else {
      try {
        await indexingClient.urlNotifications.publish({
          requestBody: {
            url: url,
            type: 'URL_UPDATED',
          },
        });
        console.log(`   ✅ Success`);
        successCount++;
      } catch (err) {
        failCount++;
        console.error(`   ❌ Failed: ${err.message}`);
        if (err.code === 429) {
          console.warn('\n⏳ [WARNING] Google Indexing API Quota exceeded (limit 200 requests/day). Stopping execution gracefully.');
          break;
        }
      }
      await sleep(REQUEST_DELAY_MS);
    }
  }

  // Process Deletions
  for (const url of urlsToDelete) {
    processedCount++;
    console.log(`[${processedCount}/${totalRequests}] Requesting index removal for: ${url}`);
    
    if (isDryRun) {
      console.log(`   🧪 [DRY RUN] Would request URL_DELETED for: ${url}`);
      successCount++;
    } else {
      try {
        await indexingClient.urlNotifications.publish({
          requestBody: {
            url: url,
            type: 'URL_DELETED',
          },
        });
        console.log(`   ✅ Success`);
        successCount++;
      } catch (err) {
        failCount++;
        console.error(`   ❌ Failed: ${err.message}`);
        if (err.code === 429) {
          console.warn('\n⏳ [WARNING] Google Indexing API Quota exceeded. Stopping execution gracefully.');
          break;
        }
      }
      await sleep(REQUEST_DELAY_MS);
    }
  }

  console.log(`\n🎉 Pipeline completed. Success: ${successCount}, Failed: ${failCount}, Total: ${totalRequests}`);
}

main().catch(err => {
  console.error('💥 Fatal Pipeline Error:', err);
  process.exit(1);
});
