// One function serves both news paths, keeping the deployment within Vercel's function limit.
import cmsHandler from './_handlers/cms.js';
import newsRefreshHandler from './_handlers/news-refresh.js';

export default function handler(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');
  return pathname.startsWith('/api/news-refresh') ? newsRefreshHandler(req, res) : cmsHandler(req, res);
}
