import React, { useEffect, useRef, useState } from 'react';
import SEO from '../common/SEO';
import { useSearchParams } from 'react-router-dom';
import {
  Languages,
  Loader2,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

const LANGUAGE_GROUPS = [
  {
    group: 'Western Europe',
    langs: [
      { code: 'FR', name: 'French',     native: 'Français',    flag: '🇫🇷' },
      { code: 'DE', name: 'German',     native: 'Deutsch',     flag: '🇩🇪' },
      { code: 'ES', name: 'Spanish',    native: 'Español',     flag: '🇪🇸' },
      { code: 'IT', name: 'Italian',    native: 'Italiano',    flag: '🇮🇹' },
      { code: 'PT', name: 'Portuguese', native: 'Português',   flag: '🇵🇹' },
      { code: 'NL', name: 'Dutch',      native: 'Nederlands',  flag: '🇳🇱' },
    ],
  },
  {
    group: 'Nordic & Baltic',
    langs: [
      { code: 'SV', name: 'Swedish',    native: 'Svenska',     flag: '🇸🇪' },
      { code: 'DA', name: 'Danish',     native: 'Dansk',       flag: '🇩🇰' },
      { code: 'FI', name: 'Finnish',    native: 'Suomi',       flag: '🇫🇮' },
      { code: 'ET', name: 'Estonian',   native: 'Eesti',       flag: '🇪🇪' },
      { code: 'LV', name: 'Latvian',    native: 'Latviešu',    flag: '🇱🇻' },
      { code: 'LT', name: 'Lithuanian', native: 'Lietuvių',    flag: '🇱🇹' },
    ],
  },
  {
    group: 'Central & Eastern Europe',
    langs: [
      { code: 'PL', name: 'Polish',     native: 'Polski',      flag: '🇵🇱' },
      { code: 'CS', name: 'Czech',      native: 'Čeština',     flag: '🇨🇿' },
      { code: 'SK', name: 'Slovak',     native: 'Slovenčina',  flag: '🇸🇰' },
      { code: 'HU', name: 'Hungarian',  native: 'Magyar',      flag: '🇭🇺' },
      { code: 'RO', name: 'Romanian',   native: 'Română',      flag: '🇷🇴' },
      { code: 'BG', name: 'Bulgarian',  native: 'Български',   flag: '🇧🇬' },
      { code: 'HR', name: 'Croatian',   native: 'Hrvatski',    flag: '🇭🇷' },
      { code: 'SL', name: 'Slovenian',  native: 'Slovenščina', flag: '🇸🇮' },
      { code: 'EL', name: 'Greek',      native: 'Ελληνικά',    flag: '🇬🇷' },
    ],
  },
];

// Flat list for toggle logic (kept for backward compat)
const LANGUAGE_OPTIONS = LANGUAGE_GROUPS.flatMap((g) => g.langs);

export default function Translate() {
  // ?text= (from the homepage box) fills the text to translate.
  const [params] = useSearchParams();
  const [text, setText] = useState(() => (params.get('text') || '').slice(0, 5000));
  const [sourceLang] = useState('EN');
  const [targetLangs, setTargetLangs] = useState(['FR']);
  const [langSearch, setLangSearch] = useState('');

  const [loading, setLoading] = useState(false);
  const [polling, setPolling] = useState(false);
  const [requestId, setRequestId] = useState(null);
  const [translations, setTranslations] = useState([]);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const pollingInterval = useRef(null);

  // --------------------------------------------------
  // Cleanup polling when component unmounts
  // --------------------------------------------------
  useEffect(() => {
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
        pollingInterval.current = null;
      }
    };
  }, []);

  // --------------------------------------------------
  // Toggle target language
  // --------------------------------------------------
  const handleLanguageToggle = (langCode) => {
    setTargetLangs((currentLangs) => {
      if (currentLangs.includes(langCode)) {
        if (currentLangs.length === 1) return currentLangs;
        return currentLangs.filter((code) => code !== langCode);
      }
      return [...currentLangs, langCode];
    });
  };

  const handleSelectAll = () => setTargetLangs(LANGUAGE_OPTIONS.map((l) => l.code));
  const handleClearAll  = () => setTargetLangs([LANGUAGE_OPTIONS[0].code]);

  // Filtered groups by search
  const filteredGroups = langSearch.trim()
    ? LANGUAGE_GROUPS.map((g) => ({
        ...g,
        langs: g.langs.filter(
          (l) =>
            l.name.toLowerCase().includes(langSearch.toLowerCase()) ||
            l.native.toLowerCase().includes(langSearch.toLowerCase()) ||
            l.code.toLowerCase().includes(langSearch.toLowerCase())
        ),
      })).filter((g) => g.langs.length > 0)
    : LANGUAGE_GROUPS;

  // --------------------------------------------------
  // Start polling
  // --------------------------------------------------
  const startPollingStatus = (id, expectedLanguages) => {
    if (pollingInterval.current) clearInterval(pollingInterval.current);

    setPolling(true);
    let requestInFlight = false;

    const stopPolling = () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
        pollingInterval.current = null;
      }
      setPolling(false);
    };

    const poll = async () => {
      if (requestInFlight) return;
      requestInFlight = true;
      try {
        const response = await fetch(`/api/translation/status/${id}`);
        if (!response.ok) throw new Error(`Status endpoint returned ${response.status}.`);
        const data = await response.json();
        const results = Array.isArray(data.results) ? data.results : [];
        setTranslations(results);
        const allFinished =
          expectedLanguages.length > 0 &&
          expectedLanguages.every((lang) => {
            const result = results.find((item) => item.target_lang === lang);
            return result && (result.status === 'SUCCESS' || result.status === 'FAILED');
          });
        if (allFinished) stopPolling();
      } catch (err) {
        console.error('Polling request failed:', err);
        stopPolling();
        setError('Unable to retrieve translation status. Please try again.');
      } finally {
        requestInFlight = false;
      }
    };

    poll();
    pollingInterval.current = setInterval(poll, 2000);
  };

  // --------------------------------------------------
  // Submit translation request
  // --------------------------------------------------
  const handleTranslateSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) { setError('Please enter some text to translate.'); return; }
    if (targetLangs.length === 0) { setError('Please select at least one target language.'); return; }
    if (pollingInterval.current) { clearInterval(pollingInterval.current); pollingInterval.current = null; }

    setLoading(true); setPolling(false); setError('');
    setTranslations([]); setRequestId(null); setCopiedIndex(null);

    try {
      const response = await fetch('/api/translation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim(), sourceLang, targetLangs }),
      });
      let data;
      try { data = await response.json(); } catch { throw new Error('Invalid response received from server.'); }
      if (!response.ok) throw new Error(data?.error || 'Failed to dispatch translation.');
      if (!data?.requestId) throw new Error('Translation request accepted but no request ID returned.');
      setRequestId(data.requestId);
      setLoading(false);
      startPollingStatus(data.requestId, [...targetLangs]);
    } catch (err) {
      console.error('Translation submission failed:', err);
      setError(err instanceof Error ? err.message : 'Something went wrong while submitting.');
      setLoading(false); setPolling(false);
    }
  };

  // --------------------------------------------------
  // Copy translation
  // --------------------------------------------------
  const copyToClipboard = async (textToCopy, index) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex((cur) => (cur === index ? null : cur)), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
      setError('Unable to copy translation to clipboard.');
    }
  };

  // --------------------------------------------------
  // Reset form
  // --------------------------------------------------
  const handleReset = () => {
    if (pollingInterval.current) { clearInterval(pollingInterval.current); pollingInterval.current = null; }
    setText(''); setTranslations([]); setRequestId('');
    setError(''); setLoading(false); setPolling(false); setCopiedIndex(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <SEO
        title="Translate business text"
        description="Translate business text between English and European languages, from French and German to Polish and Finnish."
        canonical="https://euindiaconnect.com/translate"
      />
      {/* ── Header ── */}
      <div className="flex items-center space-x-3 border-b pb-5 border-slate-200">
        <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-200">
          <Languages className="h-7 w-7 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">EU-India Connect Hub</h1>
          <p className="text-sm text-slate-500">Asynchronous AI Multi-Language Translation System</p>
        </div>
      </div>

      {/* ── Error ── */}
      {error && (
        <div className="flex items-center justify-between gap-3 bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
          <button type="button" onClick={() => setError('')} className="text-red-400 hover:text-red-600 font-bold text-lg leading-none">×</button>
        </div>
      )}

      {/* ── Translation Form ── */}
      <form onSubmit={handleTranslateSubmit} className="space-y-5">

        {/* ── Language Picker ── */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
          {/* Picker header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-200 bg-white">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Target Languages</span>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                {targetLangs.length}/{LANGUAGE_OPTIONS.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {/* Quick search */}
              <div className="relative">
                <input
                  type="text"
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  placeholder="Filter languages…"
                  className="text-xs pl-7 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-400/40 text-slate-700 w-36 placeholder:text-slate-400"
                />
                <svg className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <button type="button" onClick={handleSelectAll} className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 transition px-2 py-1 rounded hover:bg-blue-50">All</button>
              <span className="text-slate-300">|</span>
              <button type="button" onClick={handleClearAll} className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 transition px-2 py-1 rounded hover:bg-slate-100">Clear</button>
            </div>
          </div>

          {/* Grouped language grid */}
          <div className="p-4 space-y-5">
            {filteredGroups.map((group) => (
              <div key={group.group}>
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-2">
                  <span className="flex-1 h-px bg-slate-200 hidden sm:block" />
                  {group.group}
                  <span className="flex-1 h-px bg-slate-200 hidden sm:block" />
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5">
                  {group.langs.map((lang) => {
                    const selected = targetLangs.includes(lang.code);
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageToggle(lang.code)}
                        title={`${lang.name} — ${lang.native}`}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-left transition-all duration-150 border text-sm select-none ${
                          selected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                        }`}
                      >
                        <span className="text-base leading-none flex-shrink-0">{lang.flag}</span>
                        <span className="truncate font-medium text-xs leading-tight">
                          {lang.name}
                          <span className={`block text-[10px] font-normal truncate ${selected ? 'text-blue-100' : 'text-slate-400'}`}>
                            {lang.native}
                          </span>
                        </span>
                        {selected && (
                          <span className="ml-auto flex-shrink-0">
                            <Check className="h-3 w-3 text-white" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {filteredGroups.length === 0 && (
              <p className="text-center text-slate-400 text-sm py-4">No languages match "{langSearch}"</p>
            )}
          </div>

          <div className="px-5 py-2 border-t border-slate-200 bg-white text-xs text-slate-400">
            {targetLangs.length} language{targetLangs.length !== 1 ? 's' : ''} selected · Powered by EU eTranslation
          </div>
        </div>



        {/* Translation Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Source */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
              Input Text (English)
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste text to translate here (Max 5,000 characters)..."
              maxLength={5000}
              rows={8}
              disabled={loading}
              className="p-4 w-full flex-grow text-slate-800 placeholder-slate-400 focus:outline-none resize-none text-base disabled:bg-slate-50 disabled:cursor-not-allowed"
            />

            <div className="bg-slate-50 px-4 py-2 border-t border-slate-200 text-right text-xs text-slate-400 font-mono">
              {text.length}/5000 chars
            </div>
          </div>

          {/* Results */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-[250px]">
            <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Translated Results
              </span>

              {polling && (
                <span className="flex items-center text-xs text-blue-600 font-medium">
                  <RefreshCw className="h-3 w-3 mr-1 animate-spin" />

                  Processing...
                </span>
              )}
            </div>

            <div className="p-4 flex-grow space-y-4 overflow-y-auto max-h-[350px]">
              {/* Initial state */}
              {translations.length === 0 &&
                !loading &&
                !polling && (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 py-12">
                    <Languages className="h-10 w-10 mb-2 stroke-1" />

                    <p className="text-sm text-center">
                      Translations will appear here when ready.
                    </p>
                  </div>
                )}

              {/* Submitting */}
              {loading && (
                <div className="h-full flex items-center justify-center py-12 text-slate-500">
                  <Loader2 className="h-6 w-6 animate-spin mr-2 text-blue-600" />

                  <span className="text-sm font-medium">
                    Contacting system gateway...
                  </span>
                </div>
              )}

              {/* Polling before results arrive */}
              {polling && translations.length === 0 && (
                <div className="flex flex-col items-center justify-center py-10 text-slate-500">
                  <RefreshCw className="h-7 w-7 animate-spin text-blue-600 mb-3" />

                  <p className="text-sm font-medium">
                    Waiting for translation workers...
                  </p>

                  {requestId && (
                    <p className="text-xs text-slate-400 mt-1 font-mono">
                      Request: {requestId}
                    </p>
                  )}
                </div>
              )}

              {/* Results */}
              {translations.map((item, index) => {
                const status = String(
                  item.status || 'PENDING'
                ).toUpperCase();

                const isSuccess = status === 'SUCCESS';
                const isFailed = status === 'FAILED';

                return (
                  <div
                    key={`${item.target_lang}-${index}`}
                    className="border border-slate-100 rounded-lg p-3 bg-slate-50 relative group"
                  >
                    {/* Result Header */}
                    <div className="flex justify-between items-center mb-2">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs font-bold rounded uppercase">
                        {item.target_lang}
                      </span>

                      <span
                        className={`text-xs font-mono font-medium ${
                          isSuccess
                            ? 'text-green-600'
                            : isFailed
                            ? 'text-red-500'
                            : 'text-amber-500 animate-pulse'
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    {/* Successful translation */}
                    {isSuccess && (
                      <p className="text-slate-800 pr-8 text-base whitespace-pre-wrap">
                        {item.translated_text || ''}
                      </p>
                    )}

                    {/* Failed translation */}
                    {isFailed && (
                      <p className="text-sm text-red-500 italic">
                        Error processing:{' '}
                        {item.error_log || 'Unknown error'}
                      </p>
                    )}

                    {/* Pending / Processing */}
                    {!isSuccess && !isFailed && (
                      <div className="space-y-2">
                        <p className="text-xs text-slate-400">
                          Translation is being processed...
                        </p>

                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full w-1/2 rounded-full animate-pulse" />
                        </div>
                      </div>
                    )}

                    {/* Copy */}
                    {isSuccess && item.translated_text && (
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard(
                            item.translated_text,
                            index
                          )
                        }
                        className="absolute right-2 bottom-2 p-1.5 rounded-md hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition"
                        title="Copy translation"
                      >
                        {copiedIndex === index ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handleReset}
            disabled={
              loading ||
              polling ||
              (!text && translations.length === 0)
            }
            className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Reset
          </button>

          <button
            type="submit"
            disabled={
              loading ||
              polling ||
              !text.trim() ||
              targetLangs.length === 0
            }
            className="inline-flex items-center px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : polling ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Languages className="h-4 w-4 mr-2" />
                Translate
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}