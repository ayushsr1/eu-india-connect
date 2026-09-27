import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

export const LANGUAGES = [
  { code: 'EN', name: 'English', flag: '🇬🇧', native: 'English' },
  { code: 'FR', name: 'French', flag: '🇫🇷', native: 'Français' },
  { code: 'DE', name: 'German', flag: '🇩🇪', native: 'Deutsch' },
  { code: 'ES', name: 'Spanish', flag: '🇪🇸', native: 'Español' },
  { code: 'IT', name: 'Italian', flag: '🇮🇹', native: 'Italiano' },
  { code: 'NL', name: 'Dutch', flag: '🇳🇱', native: 'Nederlands' },
  { code: 'PL', name: 'Polish', flag: '🇵🇱', native: 'Polski' },
  { code: 'PT', name: 'Portuguese', flag: '🇵🇹', native: 'Português' },
  { code: 'RO', name: 'Romanian', flag: '🇷🇴', native: 'Română' },
  { code: 'SV', name: 'Swedish', flag: '🇸🇪', native: 'Svenska' },
  { code: 'DA', name: 'Danish', flag: '🇩🇰', native: 'Dansk' },
  { code: 'FI', name: 'Finnish', flag: '🇫🇮', native: 'Suomi' },
  { code: 'EL', name: 'Greek', flag: '🇬🇷', native: 'Ελληνικά' },
  { code: 'HU', name: 'Hungarian', flag: '🇭🇺', native: 'Magyar' },
  { code: 'GA', name: 'Irish', flag: '🇮🇪', native: 'Gaeilge' },
  { code: 'CS', name: 'Czech', flag: '🇨🇿', native: 'Čeština' },
  { code: 'BG', name: 'Bulgarian', flag: '🇧🇬', native: 'Български' },
  { code: 'HR', name: 'Croatian', flag: '🇭🇷', native: 'Hrvatski' },
  { code: 'SK', name: 'Slovak', flag: '🇸🇰', native: 'Slovenčina' },
  { code: 'SL', name: 'Slovenian', flag: '🇸🇮', native: 'Slovenščina' },
  { code: 'ET', name: 'Estonian', flag: '🇪🇪', native: 'Eesti' },
  { code: 'LV', name: 'Latvian', flag: '🇱🇻', native: 'Latviešu' },
  { code: 'LT', name: 'Lithuanian', flag: '🇱🇹', native: 'Lietuvių' },
  { code: 'MT', name: 'Maltese', flag: '🇲🇹', native: 'Malti' },
  { code: 'HI', name: 'Hindi', flag: '🇮🇳', native: 'हिन्दी' },
];

const LanguageContext = createContext();

// Memory cache for fallback translations to prevent duplicate network calls
const translationCache = {};

export function LanguageProvider({ children }) {
  const [currentLang, setCurrentLang] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toUpperCase();
    if (urlLang && LANGUAGES.some(l => l.code === urlLang)) {
      return urlLang;
    }
    return localStorage.getItem('user_lang') || 'EN';
  });

  const [dictionary, setDictionary] = useState({});
  const [loading, setLoading] = useState(false);
  const observerRef = useRef(null);
  const originalTextMap = useRef(new WeakMap());

  // Function to translate a single text string
  const translateText = useCallback(async (text, targetLang) => {
    if (!text || !text.trim() || targetLang === 'EN') return text;
    const cleanText = text.trim();
    if (/^\d+$/.test(cleanText) || cleanText.length < 2) return text;

    if (dictionary[cleanText]) {
      return dictionary[cleanText];
    }

    const cacheKey = `${targetLang}:${cleanText}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }

    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanText)}&langpair=en|${targetLang.toLowerCase()}`);
      const data = await res.json();
      if (data && data.responseData && data.responseData.translatedText) {
        const result = data.responseData.translatedText;
        translationCache[cacheKey] = result;
        setDictionary(prev => ({ ...prev, [cleanText]: result }));
        return result;
      }
    } catch (err) {
      // Fallback: Return original
    }
    return text;
  }, [dictionary]);

  // Load language JSON file from public/locales/
  useEffect(() => {
    let isMounted = true;
    if (currentLang === 'EN') {
      setDictionary({});
      setLoading(false);
      return;
    }

    setLoading(true);
    const langLower = currentLang.toLowerCase();

    fetch(`/locales/${langLower}.json`)
      .then(res => {
        if (!res.ok) throw new Error('Locale file not found');
        return res.json();
      })
      .then(data => {
        if (isMounted) {
          setDictionary(data || {});
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setDictionary({});
          setLoading(false);
        }
      });

    return () => { isMounted = false; };
  }, [currentLang]);

  // DOM Text Walker & Replacer Engine
  const applyTranslationsToDOM = useCallback(() => {
    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (!text || !text.trim()) return;

        // Save original English text if not saved before
        if (!originalTextMap.current.has(node)) {
          originalTextMap.current.set(node, text);
        }

        const originalText = originalTextMap.current.get(node);
        const trimmed = originalText.trim();

        if (currentLang === 'EN') {
          if (node.nodeValue !== originalText) {
            node.nodeValue = originalText;
          }
          return;
        }

        if (dictionary[trimmed]) {
          const translated = dictionary[trimmed];
          const newText = originalText.replace(trimmed, translated);
          if (node.nodeValue !== newText) {
            node.nodeValue = newText;
          }
        } else if (trimmed.length > 1 && trimmed.length < 300 && !/^\d+$/.test(trimmed)) {
          // Trigger dynamic fetch for missing key
          translateText(trimmed, currentLang).then(translated => {
            if (translated && translated !== trimmed) {
              const updatedText = originalText.replace(trimmed, translated);
              if (node.nodeValue !== updatedText) {
                node.nodeValue = updatedText;
              }
            }
          });
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // Skip script, style, textarea, input elements
        const tag = node.tagName.toLowerCase();
        if (['script', 'style', 'textarea', 'input', 'code', 'pre'].includes(tag)) return;

        for (let child of node.childNodes) {
          walk(child);
        }
      }
    };

    walk(rootEl);
  }, [currentLang, dictionary, translateText]);

  // Run DOM replacement when dictionary, currentLang, or DOM updates
  useEffect(() => {
    applyTranslationsToDOM();

    // Set up MutationObserver to translate dynamically added elements
    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new MutationObserver((mutations) => {
      let shouldTranslate = false;
      for (let mutation of mutations) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldTranslate = true;
          break;
        }
      }
      if (shouldTranslate) {
        applyTranslationsToDOM();
      }
    });

    observerRef.current.observe(rootEl, {
      childList: true,
      subtree: true
    });

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [applyTranslationsToDOM]);

  const changeLanguage = (code) => {
    setCurrentLang(code);
    localStorage.setItem('user_lang', code);
    const url = new URL(window.location);
    url.searchParams.set('lang', code);
    window.history.replaceState({}, '', url.toString());
  };

  const t = (text) => {
    if (!text || currentLang === 'EN') return text;
    const clean = text.trim();
    return dictionary[clean] || text;
  };

  const activeLangObj = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

  return (
    <LanguageContext.Provider value={{
      currentLang,
      activeLang: activeLangObj,
      setLanguage: changeLanguage,
      t,
      loading,
      dictionary,
      LANGUAGES
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
