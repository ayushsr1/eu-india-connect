// Server-side proxy for Strapi metrics so the API token never reaches the browser.
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const baseUrl = process.env.STRAPI_URL?.replace(/\/+$/, '');
  const apiToken = process.env.STRAPI_TOKEN;

  if (!baseUrl || !apiToken) {
    console.error('Missing STRAPI_URL or STRAPI_TOKEN');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const response = await fetch(`${baseUrl}/api/metrics`, {
      headers: { Authorization: `Bearer ${apiToken}` },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error('Strapi metrics request failed with status', response.status);
      return res.status(502).json({ error: 'Failed to load metrics' });
    }

    const json = await response.json();
    const data = Array.isArray(json?.data)
      ? json.data.map(({ category, description }) => ({ category, description }))
      : [];

    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ data });
  } catch (error) {
    console.error('Strapi metrics proxy error:', error.message);
    return res.status(502).json({ error: 'Failed to load metrics' });
  }
}
