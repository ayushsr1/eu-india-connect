import React, { useState, useEffect } from 'react';
import { Search, Image as ImageIcon, ExternalLink, Loader2 } from 'lucide-react';
import EuropeanaAPI from 'europeana';

export default function EUCultureAndHeritage() {
  const [query, setQuery] = useState('Leonardo Da Vinci');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Use a demo key if the user hasn't provided one
  const apiKey = import.meta.env.VITE_EUROPEANA_API_KEY;
  
  const searchEuropeana = async (searchQuery) => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const europeana = new EuropeanaAPI({
        wskey: apiKey,
      });
      
      const response = await europeana.search({
        query: searchQuery,
        rows: 12,
        media: true // Try to get items with media
      });
      
      if (response && response.items) {
        setResults(response.items);
      } else {
        setResults([]);
      }
    } catch (err) {
      console.error("Europeana API Error:", err);
      setError(err.message || "Failed to fetch data from Europeana API");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchEuropeana(query);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    searchEuropeana(query);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-4 pt-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            EU Culture & Heritage
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore thousands of digitized items from European museums, galleries, libraries and archives. Powered by the Europeana API.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for art, artists, artifacts..."
              className="w-full pl-12 pr-32 py-4 bg-white border border-gray-300 rounded-full shadow-sm focus:ring-2 focus:ring-primary focus:border-primary text-lg transition-all outline-none"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Search
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center border border-red-100 max-w-2xl mx-auto shadow-sm">
            <p className="font-medium">{error}</p>
            {error.includes('401') && (
              <p className="text-sm mt-2 text-red-500">
                You might need a valid API key. Add VITE_EUROPEANA_API_KEY to your .env file.
              </p>
            )}
          </div>
        )}

        {/* Results Grid */}
        {!loading && !error && results.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            No results found for "{query}". Try another search term.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {results.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col">
              
              {/* Image Container */}
              <div className="aspect-square bg-gray-100 relative overflow-hidden flex items-center justify-center">
                {item.edmPreview ? (
                  <img 
                    src={item.edmPreview[0]} 
                    alt={item.title?.[0] || 'Artwork'} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400 gap-2">
                    <ImageIcon className="w-12 h-12 opacity-50" />
                    <span className="text-sm font-medium">No preview</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-900 line-clamp-2 mb-2" title={item.title?.[0]}>
                  {item.title?.[0] || 'Untitled'}
                </h3>
                
                <div className="mt-auto space-y-3">
                  {item.dcCreator && (
                    <p className="text-sm text-gray-600 line-clamp-1">
                      <span className="font-semibold text-gray-700">Creator:</span> {item.dcCreator[0]}
                    </p>
                  )}
                  {item.dataProvider && (
                    <p className="text-xs text-gray-500 line-clamp-1 font-medium bg-gray-50 p-1.5 rounded inline-block w-full truncate">
                      🏛️ {item.dataProvider[0]}
                    </p>
                  )}
                  
                  <a 
                    href={item.guid} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-blue-700 transition-colors mt-2"
                  >
                    View on Europeana <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-gray-200 rounded animate-pulse w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
                  <div className="h-8 bg-gray-100 rounded animate-pulse w-full mt-4"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
