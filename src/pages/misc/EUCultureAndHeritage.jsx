import React, { useState, useEffect, useCallback } from 'react';
import { Search, Image as ImageIcon, ExternalLink, Loader2 } from 'lucide-react';
import SEO from "../../components/common/SEO";
import { useInView } from 'react-intersection-observer';

function CultureCard({ item, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 60}ms` }}
      className={`bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 border border-gray-100 group flex flex-col ${inView? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
    >
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        {item.edmPreview? (
          <img src={item.edmPreview[0]} alt={item.title?.[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400"><ImageIcon className="w-10 h-10 opacity-30" /></div>
        )}
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-900 line-clamp-2 mb-2">{item.title?.[0] || 'Untitled'}</h3>
        {item.dataProvider && <p className="text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full truncate mt-auto">🏛 {item.dataProvider[0]}</p>}
        <a href={item.guid} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:gap-2 transition-all">
          View on Europeana <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function EUCultureAndHeritage() {
  const [query, setQuery] = useState('Leonardo Da Vinci');
  const [inputValue, setInputValue] = useState('Leonardo Da Vinci');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiKey = import.meta.env.VITE_EUROPEANA_API_KEY;

  // 100% FRONTEND RUNTIME - NO npm package, direct fetch
  const searchEuropeana = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    try {
      // Europeana allows CORS - direct browser fetch, no backend
      const url = `https://api.europeana.eu/record/v2/search.json?wskey=${apiKey}&query=${encodeURIComponent(searchQuery)}&rows=24&qf=TYPE:IMAGE&media=true&profile=rich&thumbnail=true`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`Europeana error ${res.status} - check API key`);
      const data = await res.json();

      if (data.error) throw new Error(data.error);

      setResults(data?.items || []);
      // Cache for offline
      localStorage.setItem('europeana-cache-' + searchQuery, JSON.stringify({ time: Date.now(), items: data?.items || [] }));
    } catch (err) {
      setError(err.message || "Failed to fetch - check VITE_EUROPEANA_API_KEY in.env");
      // Try cache
      const cached = localStorage.getItem('europeana-cache-' + searchQuery);
      if (cached) {
        try {
          const p = JSON.parse(cached);
          if (Date.now() - p.time < 86400000) setResults(p.items);
        } catch {
          localStorage.removeItem('europeana-cache-' + searchQuery);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [apiKey]);

  useEffect(() => {
    // This effect owns the query-driven request lifecycle; the helper sets loading before fetching.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    searchEuropeana(query);
  }, [query, searchEuropeana]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim() === query.trim()) return;
    setQuery(inputValue.trim());
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pb-32">
      <SEO title="EU Culture & Heritage Explorer" description="Explore thousands of digitized artworks, manuscripts & artifacts from European museums via Europeana API." canonical="https://euindiaconnect.com/misc/european-culture-and-heritage" />
      <div className="max-w-7xl mx-auto space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 pt-16 md:pt-24">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-900">EU Culture & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">Heritage</span></h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Explore thousands of digitized items from European museums. Powered by Europeana - 100% live runtime.</p>
        </div>

        <form onSubmit={handleSearch} className="max-w-xl mx-auto sticky top-4 z-20">
          <div className="relative backdrop-blur-xl bg-white/90 p-2 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white">
            <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Search for art, artists, artifacts..." className="w-full pl-12 pr-28 py-3 bg-transparent border-0 rounded-full text-sm outline-none focus:ring-0" />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <button type="submit" disabled={loading} className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm font-semibold hover:bg-black transition-all disabled:opacity-50 flex items-center gap-2">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />} Search
            </button>
          </div>
        </form>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-center border border-red-100 max-w-2xl mx-auto"><p className="font-medium">{error}</p><p className="text-xs mt-1">Make sure VITE_EUROPEANA_API_KEY is in.env</p></div>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
          {results.map((item, i) => <CultureCard key={item.id} item={item} index={i} />)}
        </div>

        {loading && <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{[...Array(8)].map((_, i) => <div key={i} className="bg-white rounded-[1.5rem] h-80 animate-pulse bg-gray-200/60 border border-gray-100"></div>)}</div>}

        {!loading &&!error && results.length === 0 && <div className="text-center text-gray-500 py-20">No results for "{query}" - try Da Vinci, Mona Lisa, Gandhi, India</div>}
      </div>
    </div>
  );
}