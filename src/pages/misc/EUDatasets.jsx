import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, ExternalLink, Database, Calendar, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import SEO from "../../../src/components/common/SEO"

export default function EUDatasets() {
  const [data, setData] = useState({ datasets: [], total: 0, fetchedAt: '' });
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [pubFilter, setPubFilter] = useState('All');
  const [active, setActive] = useState(null);
  
  // Pagination States
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('content/euDatasets.json');
        if (!res.ok) {
          const r2 = await fetch('content/euDatasets.json');
          const j2 = await r2.json();
          setData(j2);
        } else {
          const json = await res.json();
          setData(json);
        }
      } catch (e) {
        console.error(e);
        try {
          const mod = await import('../../content/euDatasets.json');
          setData(mod.default || mod);
        } catch (e) {
          console.error('Failed to load dataset via import fallback:', e);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const publishers = useMemo(() => {
    const m = {};
    data.datasets.forEach(d => { m[d.publisher] = (m[d.publisher] || 0) + 1; });
    return Object.entries(m).sort((a,b)=>b[1]-a[1]);
  }, [data]);

  // Reset page to 1 whenever search query or publisher filter changes
  const handleSearchChange = (val) => {
    setQ(val);
    setPage(1);
  };

  const handlePubFilterChange = (val) => {
    setPubFilter(val);
    setPage(1);
  };

  const filtered = useMemo(() => {
    return data.datasets.filter(d => {
      const matchQ = !q || `${d.title} ${d.description} ${d.publisher}`.toLowerCase().includes(q.toLowerCase());
      const matchPub = pubFilter === 'All' || d.publisher === pubFilter;
      return matchQ && matchPub;
    });
  }, [data.datasets, q, pubFilter]);

  // Pagination calculation
  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginatedDatasets = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, page]);

  // Ref to the main grid for scrolling
  const gridRef = useRef(null);
  const firstRender = useRef(true);
  // Scroll to grid when filters change (but not on initial mount)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    gridRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [pubFilter, q]);

  if (loading) return <div className="p-20 text-center font-mono text-sm">Loading EU-India trade datasets from eudata.json...</div>;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950">
      {/* Top bar */}
      <SEO
        title="EU-India Trade & FTA Impact Dashboard 2026 | Economic Insights"
        description="Analyze the definitive partnership in global trade, green innovation, and long-term economic security with official EU datasets and strategic insights."
        canonical="https://euindiaconnect.com/misc/eu-datasets"
      >
      </SEO>
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm">
          <div className="flex flex-wrap gap-4 justify-between items-center">
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2"><Database className="w-5 h-5 text-blue-600"/> EU-India Trade Datasets</h1>
              <p className="text-xs text-slate-500 mt-1">Showing <b className="text-slate-900">{filtered.length}</b> of <b className="text-blue-600">{data.total}</b> datasets • Fetched {data.fetchedAt? new Date(data.fetchedAt).toLocaleString() : ''} • Source: data.europa.eu</p>
            </div>
            <div className="relative w-full md:w-1/2">
              <input value={q} onChange={e=>handleSearchChange(e.target.value)} placeholder="Search Comext, Extra-EU, India, HS6, tariff..." className="w-full pl-11 pr-4 py-2.5 rounded-full bg-slate-50 border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
              <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400"/>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-12 gap-6">
        {/* LEFT FACETS */}
        <aside className="col-span-12 lg:col-span-3">
          <div className="bg-white dark:bg-slate-900 border rounded-2xl p-5 sticky top-6">
            <p className="text-xs font-bold tracking-widest text-slate-400 mb-3">PUBLISHER FACETS</p>
            <button onClick={()=>handlePubFilterChange('All')} className={`w-full text-left flex justify-between items-center px-3 py-2 rounded-xl text-xs mb-1 ${pubFilter==='All'?'bg-blue-600 text-white':'bg-slate-50 hover:bg-slate-100'}`}>
              <span>All Publishers</span><span className="text-xs bg-black/10 px-2 py-0.5 rounded-full">{data.datasets.length}</span>
            </button>
            {publishers.map(([name,count])=>(
              <button key={name} onClick={()=>handlePubFilterChange(name)} className={`w-full text-left flex justify-between items-center px-3 py-2 rounded-xl text-xs mb-1 ${pubFilter===name?'bg-blue-600 text-white':'bg-slate-50 hover:bg-slate-100'}`}>
                <span className="truncate pr-2">{name}</span><span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{count}</span>
              </button>
            ))}
            <div className="mt-6 pt-6 border-t">
              {/* <p className="text-xs font-bold tracking-widest text-slate-400 mb-2">FORMATS</p>
              <div className="flex flex-wrap gap-2">
                {['CSV','API','TSV','JSON'].map(f=>(
                  <span key={f} className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 border">{f}</span>
                ))}
              </div> */}
            </div>
          </div>
        </aside>

        {/* GRID & PAGINATION WRAPPER */}
        <main ref={gridRef} className="col-span-12 lg:col-span-9 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {paginatedDatasets.map(ds=>(
              <div key={ds.id} onClick={()=>setActive(ds)} className="group bg-white dark:bg-slate-900 border rounded-2xl p-5 hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold"><Building2 className="w-3 h-3"/>{ds.publisher}</span>
                  {/* <div className="flex gap-1">
                    {(ds.formats || ['']).slice(0,2).map(fmt=>(
                      <span key={fmt} className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-900 text-white">{fmt}</span>
                    ))}
                  </div> */}
                </div>

                <h3 className="font-bold text-base leading-snug line-clamp-2 group-hover:text-blue-600">{ds.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mt-2">{ds.description}</p>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-400 border-t pt-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/>{new Date(ds.modified || ds.pubDate).toLocaleDateString()}</span>
                  <span className="font-mono truncate max-w-xs">{ds.id.slice(0,18)}...</span>
                </div>

                <div className="mt-3 flex gap-2">
                  <a href={ds.link} target="_blank" onClick={e=>e.stopPropagation()} className="flex-1 text-center bg-slate-900 group-hover:bg-blue-600 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors">View Dataset <ExternalLink className="w-3.5 h-3.5"/></a>
                  <button onClick={e=>{e.stopPropagation(); setActive(ds)}} className="px-3 py-2.5 rounded-xl bg-slate-50 border text-xs font-bold">Details</button>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION CONTROLS */}
          {totalPages > 1 && (
            <div className="bg-white dark:bg-slate-900 border rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <button 
                onClick={() => setPage(p => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
              >
                <ChevronLeft className="w-4 h-4"/> Previous
              </button>
              
              <span className="text-xs font-bold text-slate-600">
                Page <span className="text-blue-600">{page}</span> of {totalPages}
              </span>

              <button 
                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
              >
                Next <ChevronRight className="w-4 h-4"/>
              </button>
            </div>
          )}
        </main>
      </div>

      {/* MODAL */}
      {active && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={()=>setActive(null)}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full overflow-hidden" onClick={e=>e.stopPropagation()}>
            <div className="p-6">
              <div className="flex gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">{active.publisher}</span>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-xs font-mono">{active.id}</span>
              </div>
              <h2 className="text-lg font-bold leading-snug">{active.title}</h2>
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">{active.description}</p>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl"><p className="text-xs text-slate-400 font-bold">PUBLISHER</p><p className="font-bold mt-1">{active.publisher}</p></div>
                <div className="bg-slate-50 p-3 rounded-xl"><p className="text-xs text-slate-400 font-bold">MODIFIED</p><p className="font-bold mt-1">{new Date(active.modified).toLocaleString()}</p></div>
              </div>

              <div className="mt-6 flex gap-3">
                <a href={active.link} target="_blank" className="flex-1 bg-blue-600 text-white text-xs font-bold py-3 rounded-xl text-center">Open on data.europa.eu →</a>
                <button onClick={()=>setActive(null)} className="px-6 py-3 rounded-xl bg-slate-100 text-xs font-bold">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}