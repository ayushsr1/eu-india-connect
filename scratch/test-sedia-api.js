async function testSearch(keywords, page = 1) {
  const res = await fetch(`https://api.tech.ec.europa.eu/search-api/prod/rest/search?apiKey=SEDIA&text=${encodeURIComponent(keywords || '*')}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      pageNumber: page,
      pageSize: 12,
      searchKeywords: keywords || "",
      sort: "es_SortDate:DESC"
    })
  });

  const data = await res.json();
  console.log(`Query "${keywords}" Page ${page}: Total=${data.totalResults}, Count=${data.results ? data.results.length : 0}`);
  if (data.results && data.results.length > 0) {
    const item = data.results[0];
    const prog = item.metadata?.esST_programmes?.[0] || item.frameworkProgramme || "EU Programme";
    const date = item.metadata?.esDA_endDate?.[0] || item.metadata?.es_SortDate?.[0] || "2026-12-31";
    console.log("Sample Mapped Item:", {
      id: item.reference || item.metadata?.esNU_id?.[0] || item.identifier,
      title: item.summary || item.title || "EU Grant Call",
      url: item.url,
      prog,
      date
    });
  }
}

async function run() {
  await testSearch("Horizon");
  await testSearch("Digital");
  await testSearch("Energy");
  await testSearch("Horizon", 2);
}

run();
