async function testIntegration() {
  const query = "Horizon";
  
  // 1. Fetch Facets
  const facetRes = await fetch(`https://api.tech.ec.europa.eu/search-api/prod/rest/facet?apiKey=SEDIA&text=${encodeURIComponent(query)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query })
  });
  const facetData = await facetRes.json();

  let progFacet = null;
  let statusFacet = null;
  if (facetData.facets) {
    progFacet = facetData.facets.find(f => (f.name || f.field) === "frameworkProgramme") || facetData.facets.find(f => (f.name || f.field) === "programmeDivision");
    statusFacet = facetData.facets.find(f => (f.name || f.field) === "status");
  }

  console.log("=== LIVE FACET COUNTS ===");
  if (progFacet && progFacet.values) {
    console.log("Programmes:", progFacet.values.slice(0, 5).map(v => `${v.value || v.rawValue} (${v.count})`));
  }
  if (statusFacet && statusFacet.values) {
    console.log("Statuses:", statusFacet.values.slice(0, 5).map(v => `${v.value || v.rawValue} (${v.count})`));
  }

  // 2. Fetch Search with Sorting & Pagination
  const searchRes = await fetch(`https://api.tech.ec.europa.eu/search-api/prod/rest/search?apiKey=SEDIA&text=${encodeURIComponent(query)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      pageNumber: 1,
      pageSize: 5,
      searchKeywords: query,
      sort: "es_SortDate:DESC"
    })
  });
  const searchData = await searchRes.json();
  console.log("\n=== LIVE SEARCH RESULTS ===");
  console.log("Total Results:", searchData.totalResults);
  console.log("Results count:", searchData.results ? searchData.results.length : 0);
}

testIntegration();
