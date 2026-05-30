import http from 'http';
import { URL } from 'url';
import readline from 'readline';
import { google } from 'googleapis';

const PORT = 8080;
const REDIRECT_URI = `http://localhost:${PORT}`;

// Create standard readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const askQuestion = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
  console.log('\n======================================================');
  console.log('🔑 Google Search Console Indexing API - Token Generator');
  console.log('======================================================');
  console.log('\nThis helper will generate a permanent Google OAuth2 **Refresh Token**.');
  console.log('Since you already own the property in Google Search Console, this');
  console.log('authenticates the automation script as *your user*, completely');
  console.log('bypassing the "Failed to add user" Service Account bug!\n');

  console.log('👉 First, create an OAuth 2.0 Client ID in your Google Cloud Console:');
  console.log('   1. Go to https://console.cloud.google.com/apis/credentials');
  console.log('   2. Click "+ Create Credentials" and select "OAuth client ID"');
  console.log('   3. Set Application type to "Web application" (recommended)');
  console.log('   4. Under "Authorized redirect URIs", add:');
  console.log(`      \x1b[36m${REDIRECT_URI}\x1b[0m`);
  console.log('   5. Click "Create" and copy the Client ID and Client Secret.\n');

  const clientId = (await askQuestion('📋 Enter your GOOGLE_CLIENT_ID: ')).trim();
  const clientSecret = (await askQuestion('📋 Enter your GOOGLE_CLIENT_SECRET: ')).trim();

  if (!clientId || !clientSecret) {
    console.error('❌ Error: Both Client ID and Client Secret are required.');
    rl.close();
    process.exit(1);
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret, REDIRECT_URI);

  // Generate authorization URL
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline', // Demands a refresh token
    prompt: 'consent', // Forces the consent screen so a new refresh token is always returned
    scope: ['https://www.googleapis.com/auth/indexing'],
  });

  console.log('\n======================================================');
  console.log('🔓 Step 1: Open this URL in your web browser:');
  console.log('======================================================');
  console.log(`\n\x1b[36m${authUrl}\x1b[0m\n`);
  console.log('💡 Log in using the Google Account that owns the Google Search Console property.');
  console.log('⏳ Awaiting authorization in your browser...');

  let serverClosed = false;

  // Boot up a temporary local HTTP server to receive the redirect
  const server = http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url, REDIRECT_URI);
      const code = reqUrl.searchParams.get('code');

      if (code) {
        // Send a success response page to the browser
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
          <html>
            <body style="font-family: system-ui, sans-serif; text-align: center; padding: 50px; background: #fafafa;">
              <div style="background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); display: inline-block; max-width: 500px;">
                <h1 style="color: #4CAF50; margin-bottom: 10px;">🎉 Authorization Successful!</h1>
                <p style="color: #666; font-size: 16px;">The local script has captured the authorization code.</p>
                <p style="color: #888; font-size: 14px; margin-top: 20px;">You can close this browser tab and return to your terminal.</p>
              </div>
            </body>
          </html>
        `);

        console.log('\n⚡ Authorization code received automatically!');
        server.close();
        serverClosed = true;

        await exchangeCodeForTokens(oauth2Client, code, clientId, clientSecret);
        rl.close();
      } else {
        res.writeHead(404);
        res.end('Not Found');
      }
    } catch (err) {
      res.writeHead(500);
      res.end('Internal Server Error');
      console.error('❌ Error handling redirect request:', err.message);
    }
  });

  server.listen(PORT, (err) => {
    if (err) {
      console.error(`⚠️ Local server could not start on port ${PORT}:`, err.message);
    }
  });

  // Provide a manual copy-paste backup prompt in case they are running on a headless server or port is blocked
  console.log('\n======================================================');
  console.log('💡 Manual Backup Option:');
  console.log('======================================================');
  console.log('If the browser redirect doesn\'t load, or you are on a remote server,');
  console.log('copy the code from the address bar (it looks like "?code=4/xxxx...")');
  console.log('and paste it below.\n');

  const manualCode = await askQuestion('📋 Enter the code (optional, press Enter to skip if automatic): ');
  
  if (!serverClosed && manualCode.trim()) {
    server.close();
    serverClosed = true;
    
    // Extract code from URL if they pasted the entire redirect URL instead of just the code
    let parsedCode = manualCode.trim();
    if (parsedCode.includes('code=')) {
      try {
        const u = new URL(parsedCode);
        parsedCode = u.searchParams.get('code');
      } catch (e) {
        const match = parsedCode.match(/[?&]code=([^&]+)/);
        if (match) parsedCode = match[1];
      }
    }

    console.log(`\n⚡ Processing manually pasted code...`);
    await exchangeCodeForTokens(oauth2Client, parsedCode, clientId, clientSecret);
  }

  rl.close();
}

async function exchangeCodeForTokens(oauth2Client, code, clientId, clientSecret) {
  try {
    const { tokens } = await oauth2Client.getToken(code);
    
    if (!tokens.refresh_token) {
      console.warn('\n⚠️ Warning: No Refresh Token was returned!');
      console.warn('This usually means the app was already authorized. Try these steps:');
      console.warn('1. Go to your Google Account Third-Party Access: https://myaccount.google.com/permissions');
      console.warn('2. Remove access for your GCP OAuth Client.');
      console.warn('3. Re-run this script to force a new consent screen.\n');
    }

    console.log('\n======================================================');
    console.log('🎉 SUCCESS! Copy these environment variables:');
    console.log('======================================================\n');
    console.log(`GOOGLE_CLIENT_ID=${clientId}`);
    console.log(`GOOGLE_CLIENT_SECRET=${clientSecret}`);
    console.log(`GOOGLE_REFRESH_TOKEN=${tokens.refresh_token || 'N/A (See Warning Above)'}`);
    console.log('\n======================================================');
    console.log('🔒 GitHub Secrets Instructions:');
    console.log('======================================================');
    console.log('In your GitHub Repository, go to:');
    console.log('Settings > Secrets and variables > Actions > New repository secret');
    console.log('Add the following three Secrets exactly as shown above.');
    console.log('They will be used securely by your deployment workflow.\n');
  } catch (err) {
    console.error('\n❌ Failed to exchange authorization code for tokens:', err.message);
  }
}

main().catch((err) => {
  console.error('💥 Fatal Generator Error:', err);
  process.exit(1);
});
