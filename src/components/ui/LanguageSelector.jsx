import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSelector({ scrolled }) {
  const { currentLang, activeLang, setLanguage, LANGUAGES, loading } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredLangs = LANGUAGES.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.native.toLowerCase().includes(search.toLowerCase()) ||
    l.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 shadow-sm border ${
          scrolled
            ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
            : 'bg-white/10 hover:bg-white/20 border-white/25 text-white backdrop-blur-md'
        }`}
        title="Change Website Language"
      >
        <span className="text-sm leading-none">{activeLang.flag}</span>
        <span className="font-mono tracking-wider">{activeLang.code}</span>
        {loading && (
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        )}
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Popover Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2.5 w-72 md:w-80 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl p-3 z-[9999] animate-in fade-in zoom-in-95 text-slate-800">
          {/* Header & Search */}
          <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="text-base">🌐</span>
              <span className="text-xs font-bold text-slate-900 tracking-wide uppercase">Select Language</span>
            </div>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              {LANGUAGES.length} Available
            </span>
          </div>

          <div className="mb-2.5 px-1">
            <input
              type="text"
              placeholder="Search language (e.g. French, German)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-slate-100 border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-slate-800 placeholder:text-slate-400"
              autoFocus
            />
          </div>

          {/* Languages Grid */}
          <div className="max-h-60 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
            {filteredLangs.map((lang) => {
              const isActive = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-all duration-150 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-sm'
                      : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{lang.flag}</span>
                    <div className="flex flex-col leading-tight">
                      <span className={isActive ? 'text-white font-bold' : 'font-medium text-slate-900'}>
                        {lang.native}
                      </span>
                      <span className={`text-[10px] ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>
                        {lang.name}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {lang.code}
                    </span>
                    {isActive && <span className="text-white text-xs">✓</span>}
                  </div>
                </button>
              );
            })}

            {filteredLangs.length === 0 && (
              <div className="py-4 text-center text-xs text-slate-400 font-medium">
                No matching language found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
