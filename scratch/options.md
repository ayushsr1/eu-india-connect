Yes, absolutely! Since you are already hosting on Vercel and using serverless functions, you can implement this. 

You have **three main options** to achieve server-rendered metadata on Vercel, ranging from a quick serverless trick to a full framework migration.

---

### Option 1: The "Meta Tag Injector" (Lightweight & Easiest)
Instead of migrating the entire codebase to SSR, you keep the Vite React app exactly as it is, but write a Vercel Serverless Function (or Vercel Edge Middleware) to intercept HTML requests.

1. In `vercel.json`, you redirect page requests (like `/framework-and-policy/*`) to a Vercel Serverless Function (e.g. `/api/ssr-meta.js`).
2. The serverless function:
   * Detects the requested URL.
   * Reads the built `index.html` file into memory.
   * Replaces the static `<title>` and `<meta name="description">` tags with the correct values for that route.
   * Sends the modified HTML back to the browser/Googlebot.
<truncated 1961 bytes>