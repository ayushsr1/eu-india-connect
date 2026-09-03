const endpoint = `https://api.tech.ec.europa.eu/search-api/prod/rest/search?apiKey=SEDIA&text=Horizon`;

fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    pageNumber: 1,
    pageSize: 30,
    searchKeywords: "Horizon",
    sort: "es_SortDate:DESC"
  })
}).then(r => r.json()).then(data => {
  const stripHtml = (str) => (str || '').replace(/<[^>]*>?/gm, '').trim();

  const clean = [];
  const seen = new Set();

  (data.results || []).forEach(item => {
    const lang = (item.language || item.metadata?.language?.[0] || 'en').toLowerCase();
    if (lang !== 'en' && lang !== 'eng') return;

    const url = (item.url || '').toLowerCase();
    if (url.includes('/support/faq/') || url.includes('/support/events/') || url.includes('/org-details/')) return;

    const rawTitle = item.metadata?.title?.[0] || item.summary || item.content || '';
    const cleanTitle = stripHtml(rawTitle);
    if (!cleanTitle) return;

    const titleKey = cleanTitle.toLowerCase();
    if (seen.has(titleKey)) return;
    seen.add(titleKey);

    const prog = item.metadata?.esST_programmes?.[0] || item.frameworkProgramme || "Horizon Europe";
    const dateRaw = item.metadata?.esDA_endDate?.[0] || item.metadata?.es_SortDate?.[0];

    clean.push({
      id: item.reference || item.identifier || "CALL-2026",
      title: cleanTitle,
      prog,
      date: dateRaw ? dateRaw.split('T')[0] : "2026-11-30",
      url: item.url
    });
  });

  console.log("Raw count:", data.results.length);
  console.log("Clean count:", clean.length);
  console.log("Sample Clean 1:", clean[0]);
  console.log("Sample Clean 2:", clean[1]);
});
