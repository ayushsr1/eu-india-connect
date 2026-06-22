import React, { useState } from 'react';
import { Search, ExternalLink, Globe, Briefcase, BookOpen, UserCheck } from 'lucide-react';
import notionData from '../../../../content/notionData.json';

export default function TalentPortalDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter for 'people' pillar
  const peoplePortals = notionData.filter(item => item.pillar === "people");

  // Get unique categories for people pillar
  const categories = ["All", ...new Set(peoplePortals.map(item => item.category))];

  // Filtering logic
  const filteredPortals = peoplePortals.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Job Matching":
        return <UserCheck className="w-5 h-5 text-blue-500" />;
      case "Talent Mobility":
        return <Briefcase className="w-5 h-5 text-emerald-500" />;
      case "Consular Services":
        return <Globe className="w-5 h-5 text-orange-500" />;
      default:
        return <BookOpen className="w-5 h-5 text-slate-500" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Job Matching":
        return "bg-blue-50 border-blue-100 text-blue-700";
      case "Talent Mobility":
        return "bg-emerald-50 border-emerald-100 text-emerald-700";
      case "Consular Services":
        return "bg-orange-50 border-orange-100 text-orange-700";
      default:
        return "bg-slate-50 border-slate-100 text-slate-700";
    }
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <Globe className="w-3.5 h-3.5" />
            Notion Live Directory
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Live Talent & Visa Directory
          </h2>
          <p className="text-slate-600 mt-4 text-sm md:text-base font-medium">
            Explore active job matching portals, regional talent sites, and consular guidance resources directly synced from our bilateral coordination databases.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 mb-12 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search portals, tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white text-sm font-semibold transition-all"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 border ${
                      isActive 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-md' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Portals Grid */}
        {filteredPortals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPortals.map((item, idx) => (
              <div 
                key={idx}
                className="group relative bg-white border border-slate-100 rounded-3xl p-6 shadow-md hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                      {getCategoryIcon(item.category)}
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  {/* Extra links if any */}
                  {(item.extraText || item.extraText1) && (
                    <div className="mb-6 pt-4 border-t border-slate-50 space-y-2">
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Sub-portals</div>
                      {item.extraText && (
                        <a 
                          href={item.extraText.split(': ')[1]} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-semibold text-blue-500 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {item.extraText.split(': ')[0]}
                        </a>
                      )}
                      {item.extraText1 && (
                        <a 
                          href={item.extraText1.split(': ')[1]} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-semibold text-blue-500 hover:underline"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {item.extraText1.split(': ')[0]}
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Primary Outbound Link Button */}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-200 mt-4"
                >
                  <span>Launch Tool</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-100">
            <Globe className="w-12 h-12 text-slate-350 mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-slate-700">No tools found</h3>
            <p className="text-sm text-slate-400 mt-1">Try resetting your search query or category filter.</p>
          </div>
        )}

      </div>
    </section>
  );
}
