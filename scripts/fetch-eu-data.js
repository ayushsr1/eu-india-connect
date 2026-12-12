// scripts/fetch-eu-data.js - FINAL CLEAN VERSION
import fs from 'fs';
import path from 'path';

const OUTPUT = path.resolve('src/content/euDatasets.json');

async function fetchDatasets() {
  console.log('🌍 Fetching EU-India trade...');

  const url = `https://data.europa.eu/api/hub/search/search?q=India+trade&filters=dataset&limit=100&page=0&sort=relevance+desc`;

  let data;
  try {
    const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`EU data API returned status ${res.status}`);
    data = await res.json();
  } catch (fetchError) {
    try {
      const cachedData = JSON.parse(fs.readFileSync(OUTPUT, 'utf8'));
      if (!Array.isArray(cachedData.datasets)) {
        throw new Error('Cached EU data has no datasets array');
      }

      console.warn(`⚠️ EU data fetch failed (${fetchError.message}); using ${cachedData.datasets.length} cached datasets.`);
      return;
    } catch (cacheError) {
      throw new Error(
        `EU data fetch failed (${fetchError.message}) and no valid cached dataset is available (${cacheError.message}).`
      );
    }
  }

  let results = data.result?.results || [];
  console.log(`Raw: ${results.length} / ${data.result?.count}`);

  // === FILTERS ===
  const JUNK_PUBLISHERS = ['zenodo', 'research', 'university', 'lund', 'bristol', 'eesti'];
  const JUNK_TITLES = ['trade mark', 'trademark', 'eutm', 'elrc', 'open trade', 'g12_15', 'guidelines'];
  const MUST_HAVE = ['trade', 'india', 'tariff', 'customs', 'import', 'export', 'fta', 'comext', 'eurostat', 'comecon', 'extra-eu'];

  const clean = results.filter(item => {
    const title = (item.title?.en || Object.values(item.title || {})[0] || '').toLowerCase();
    const publisher = (item.publisher?.name || '').toLowerCase();
    const desc = (item.description?.en || Object.values(item.description || {})[0] || '').toLowerCase();
    const id = (item.id || '').toLowerCase();

    // 1. Remove Zenodo & university junk
    if (JUNK_PUBLISHERS.some(j => publisher.includes(j) || id.includes(j))) return false;

    // 2. Remove Trade MARK (logo) junk - your main issue
    if (JUNK_TITLES.some(j => title.includes(j))) return false;

    // 3. Keep only real trade stuff
    const isRelevant = MUST_HAVE.some(k => title.includes(k) || desc.includes(k));
    return isRelevant;
  });

  // Sort: Eurostat + India on top
  clean.sort((a, b) => {
    const getTitle = (x) => (x.title?.en || Object.values(x.title||{})[0] || '').toLowerCase();
    const ta = getTitle(a);
    const tb = getTitle(b);
    const score = (t) => (t.includes('india')?10:0) + (t.includes('extra-eu')?5:0) + (t.includes('comext')?4:0);
    return score(tb) - score(ta);
  });

  console.log(`Cleaned: ${clean.length} relevant trade datasets`);

    // SAFE string extractor
  function getText(field) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    if (typeof field === 'object') {
      // case: {en: "text"} or {en: {type, resource}}
      const firstVal = field.en || Object.values(field)[0];
      if (typeof firstVal === 'string') return firstVal;
      if (typeof firstVal === 'object') {
        return firstVal.resource || firstVal.value || JSON.stringify(firstVal);
      }
    }
    return String(field);
  }

  let finalDatasets = clean.map(item => ({
    id: item.id,
    title: getText(item.title) || 'Untitled',
    description: getText(item.description).slice(0, 350),
    link: `https://data.europa.eu/data/datasets/${item.id}`,
    modified: item.modified || item.releaseDate || new Date().toISOString(),
    publisher: getText(item.publisher?.name || item.publisher) || 'EU',
    pubDate: item.modified || item.releaseDate || new Date().toISOString(),
    guid: item.id
  }));

  // FALLBACK if API gives 0 after cleaning
  if (finalDatasets.length === 0) {
    console.log('⚠️ API gave only junk after filter, using fallback');
    finalDatasets = [
      {
        id: 'mlzmi7e0iu6v5xrbu9uzg',
        guid: 'mlzmi7e0iu6v5xrbu9uzg',
        title: 'Extra-EU trade by partner - India',
        description: 'Extra-EU trade by partner including India - monthly trade value, imports and exports.',
        link: 'https://data.europa.eu/data/datasets/mlzmi7e0iu6v5xrbu9uzg',
        modified: new Date().toISOString(),
        pubDate: new Date().toISOString(),
        publisher: 'Eurostat'
      },
      {
        id: 'papkofg8zsts5cyokpyq',
        guid: 'papkofg8zsts5cyokpyq',
        title: 'EU trade since 1988 by HS6 - India breakdown',
        description: 'EU trade since 1988 by HS6 classification - includes India trade flows by product chapter.',
        link: 'https://data.europa.eu/data/datasets/papkofg8zsts5cyokpyq',
        modified: new Date().toISOString(),
        pubDate: new Date().toISOString(),
        publisher: 'Eurostat'
      },
      {
        id: 'eurostat-comext',
        guid: 'eurostat-comext',
        title: 'EU-India Trade in Goods - Comext Database',
        description: 'Monthly EU trade statistics with India by HS chapter, value and quantity 2020-2026.',
        link: 'https://ec.europa.eu/eurostat/databrowser/view/ext_lt_intercc/default/table',
        modified: new Date().toISOString(),
        pubDate: new Date().toISOString(),
        publisher: 'Eurostat'
      }
    ];
  }

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify({
    fetchedAt: new Date().toISOString(),
    total: finalDatasets.length,
    datasets: finalDatasets
  }, null, 2));

  console.log(`✅ Saved ${finalDatasets.length} datasets to ${OUTPUT}`);
}

fetchDatasets();