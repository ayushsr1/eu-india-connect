async function testFacetApi() {
  const resPOST = await fetch("https://api.tech.ec.europa.eu/search-api/prod/rest/facet?apiKey=SEDIA&text=***", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: "Horizon" })
  });
  const data = await resPOST.json();
  data.facets.forEach((f) => {
    if (["frameworkProgramme", "status", "type", "programmePeriod"].includes(f.name || f.field)) {
      console.log(`\n=== FACET: ${f.name || f.field} ===`);
      console.log(JSON.stringify(f.values.slice(0, 10), null, 2));
    }
  });
}

testFacetApi();
