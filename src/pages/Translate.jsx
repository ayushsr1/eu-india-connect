import React, { useEffect, useRef, useState } from 'react';
import {
  Languages,
  Loader2,
  Copy,
  Check,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { code: 'FR', name: 'French (Français)' },
  { code: 'DE', name: 'German (Deutsch)' },
  { code: 'ES', name: 'Spanish (Español)' },
  { code: 'IT', name: 'Italian (Italiano)' },
  { code: 'PL', name: 'Polish (Polski)' },
  { code: 'NL', name: 'Dutch (Nederlands)' },
];

export default function Translate() {
  const [text, setText] = useState('');
  const [sourceLang] = useState('EN');
  const [targetLangs, setTargetLangs] = useState(['FR']);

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
        // Always keep at least one language selected
        if (currentLangs.length === 1) {
          return currentLangs;
        }

        return currentLangs.filter((code) => code !== langCode);
      }

      return [...currentLangs, langCode];
    });
  };

  // --------------------------------------------------
  // Start polling
  // --------------------------------------------------
  const startPollingStatus = (id, expectedLanguages) => {
    // Clear any existing polling interval first
    if (pollingInterval.current) {
      clearInterval(pollingInterval.current);
    }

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
        const response = await fetch(`/api/translate/status/${id}`);

        if (!response.ok) {
          throw new Error(`Status endpoint returned ${response.status}.`);
        }

        const data = await response.json();

        const results = Array.isArray(data.results)
          ? data.results
          : [];

        setTranslations(results);

        // ----------------------------------------------
        // Check whether every requested language finished
        // ----------------------------------------------
        const allFinished =
          expectedLanguages.length > 0 &&
          expectedLanguages.every((lang) => {
            const result = results.find(
              (item) => item.target_lang === lang
            );

            return (
              result &&
              (result.status === 'SUCCESS' ||
                result.status === 'FAILED')
            );
          });

        if (allFinished) {
          stopPolling();
        }
      } catch (err) {
        console.error('Polling request failed:', err);
        stopPolling();
        setError('Unable to retrieve translation status. Please try again.');
      } finally {
        requestInFlight = false;
      }
    };

    // Run immediately instead of waiting 2 seconds
    poll();

    // Then continue every 2 seconds
    pollingInterval.current = setInterval(poll, 2000);
  };

  // --------------------------------------------------
  // Submit translation request
  // --------------------------------------------------
  const handleTranslateSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError('Please enter some text to translate.');
      return;
    }

    if (targetLangs.length === 0) {
      setError('Please select at least one target language.');
      return;
    }

    // Stop any previous polling
    if (pollingInterval.current) {
      clearInterval(pollingInterval.current);
      pollingInterval.current = null;
    }

    setLoading(true);
    setPolling(false);
    setError('');
    setTranslations([]);
    setRequestId(null);
    setCopiedIndex(null);

    try {
      const response = await fetch('/api/translate/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text.trim(),
          sourceLang,
          targetLangs,
        }),
      });

      let data;

      try {
        data = await response.json();
      } catch {
        throw new Error('Invalid response received from server.');
      }

      if (!response.ok) {
        throw new Error(
          data?.error || 'Failed to dispatch translation.'
        );
      }

      if (!data?.requestId) {
        throw new Error(
          'Translation request was accepted but no request ID was returned.'
        );
      }

      setRequestId(data.requestId);
      setLoading(false);

      // Start polling using the languages from THIS request
      startPollingStatus(data.requestId, [...targetLangs]);
    } catch (err) {
      console.error('Translation submission failed:', err);

      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while submitting the translation.'
      );

      setLoading(false);
      setPolling(false);
    }
  };

  // --------------------------------------------------
  // Copy translation
  // --------------------------------------------------
  const copyToClipboard = async (textToCopy, index) => {
    try {
      await navigator.clipboard.writeText(textToCopy);

      setCopiedIndex(index);

      setTimeout(() => {
        setCopiedIndex((current) =>
          current === index ? null : current
        );
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
      setError('Unable to copy translation to clipboard.');
    }
  };

  // --------------------------------------------------
  // Reset form
  // --------------------------------------------------
  const handleReset = () => {
    if (pollingInterval.current) {
      clearInterval(pollingInterval.current);
      pollingInterval.current = null;
    }

    setText('');
    setTranslations([]);
    setRequestId(null);
    setError('');
    setLoading(false);
    setPolling(false);
    setCopiedIndex(null);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 border-b pb-4 border-slate-200">
        <Languages className="h-8 w-8 text-blue-600" />

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            EU-India Connect Hub
          </h1>

          <p className="text-sm text-slate-500">
            Asynchronous AI Multi-Language Translation System
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center justify-between gap-3 bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />

            <span>{error}</span>
          </div>

          <button
            type="button"
            onClick={() => setError('')}
            className="text-red-500 hover:text-red-700 font-medium"
          >
            ×
          </button>
        </div>
      )}

      {/* Translation Form */}
      <form onSubmit={handleTranslateSubmit} className="space-y-4">
        {/* Language Selectors */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
            Target Languages
          </span>

          <div className="flex flex-wrap gap-2">
            {LANGUAGE_OPTIONS.map((lang) => {
              const selected = targetLangs.includes(lang.code);

              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() =>
                    handleLanguageToggle(lang.code)
                  }
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition border ${
                    selected
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lang.name}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-400">
            {targetLangs.length} language
            {targetLangs.length !== 1 ? 's' : ''} selected
          </p>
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