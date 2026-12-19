import { Check, ChevronDown, Globe, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  findLanguageByCode,
  getLanguageDir,
  LANGUAGE_STORAGE_KEY,
  LanguageOption,
  SOURCE_LANGUAGE,
  WORLD_LANGUAGES,
} from '../data/languages';

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            autoDisplay: boolean;
            multilanguagePage?: boolean;
          },
          elementId: string,
        ) => unknown;
      };
    };
    googleTranslateElementInit?: () => void;
    __deemTranslateLoaded?: boolean;
  }
}

const GT_SCRIPT_ID = 'deem-google-translate-script';

function clearGoogTransCookies() {
  try {
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = `googtrans=; ${expired}; path=/`;
    const host = window.location.hostname;
    if (host) {
      document.cookie = `googtrans=; ${expired}; path=/; domain=${host}`;
      const parts = host.split('.');
      if (parts.length >= 2) {
        const rootDomain = `.${parts.slice(-2).join('.')}`;
        document.cookie = `googtrans=; ${expired}; path=/; domain=${rootDomain}`;
      }
    }
  } catch {
    // Ignore cookie errors in restricted standalone contexts
  }
}

function setGoogTransCookie(targetCode: string) {
  if (targetCode === SOURCE_LANGUAGE) {
    clearGoogTransCookies();
    return;
  }
  try {
    const value = `/${SOURCE_LANGUAGE}/${targetCode}`;
    document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
    const host = window.location.hostname;
    if (host && !host.includes('localhost')) {
      document.cookie = `googtrans=${value}; path=/; domain=${host}; SameSite=Lax`;
    }
  } catch {
    // Ignore cookie errors in restricted standalone contexts
  }
}

function applyDocumentDirection(code: string) {
  const dir = getLanguageDir(code);
  document.documentElement.dir = dir;
  document.documentElement.lang = code;
  if (document.body) {
    document.body.dir = dir;
  }
}

function getTranslateSelect(): HTMLSelectElement | null {
  return document.querySelector<HTMLSelectElement>(
    '#google_translate_element select.goog-te-combo',
  );
}

function getRestoreOriginalButton(): HTMLElement | null {
  const bannerFrame = document.querySelector<HTMLIFrameElement>(
    'iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd',
  );
  if (!bannerFrame) return null;
  try {
    const doc = bannerFrame.contentDocument || bannerFrame.contentWindow?.document;
    if (!doc) return null;
    return (
      doc.getElementById(':1.restore') ||
      doc.querySelector<HTMLElement>('button[id*="restore"]')
    );
  } catch {
    return null;
  }
}

function triggerGoogleTranslate(code: string): boolean {
  const select = getTranslateSelect();
  if (!select) return false;

  if (code === SOURCE_LANGUAGE) {
    const restoreBtn = getRestoreOriginalButton();
    if (restoreBtn) {
      restoreBtn.click();
      return true;
    }
    // Fallback: select empty/source option
    select.value = '';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    select.value = SOURCE_LANGUAGE;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  // Match Google's occasional legacy codes (he -> iw, jv -> jw)
  const hasExact = Array.from(select.options).some((opt) => opt.value === code);
  const resolvedValue = hasExact
    ? code
    : code === 'he'
      ? 'iw'
      : code === 'jv'
        ? 'jw'
        : code;

  const matched = Array.from(select.options).some(
    (opt) => opt.value === resolvedValue,
  );
  if (!matched) return false;

  select.value = resolvedValue;
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

export function LanguageSwitcher() {
  const [selectedCode, setSelectedCode] = useState<string>(() => {
    if (typeof window === 'undefined') return SOURCE_LANGUAGE;
    try {
      return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) || SOURCE_LANGUAGE;
    } catch {
      return SOURCE_LANGUAGE;
    }
  });

  const [languages, setLanguages] = useState<LanguageOption[]>(WORLD_LANGUAGES);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const retryTimerRef = useRef<number | null>(null);

  // Ensure direction matches selected language immediately
  useEffect(() => {
    applyDocumentDirection(selectedCode);
  }, [selectedCode]);

  // Load Google Translate Website Element once
  useEffect(() => {
    const mergeDynamicLanguages = () => {
      const select = getTranslateSelect();
      if (!select || select.options.length < 2) return;

      setLanguages((prev) => {
        const existing = new Set(prev.map((l) => l.code.toLowerCase()));
        const additions: LanguageOption[] = [];
        Array.from(select.options).forEach((opt) => {
          const val = opt.value?.trim();
          const label = opt.textContent?.trim();
          if (!val || !label) return;
          const normalized = val === 'iw' ? 'he' : val === 'jw' ? 'jv' : val;
          if (
            !existing.has(val.toLowerCase()) &&
            !existing.has(normalized.toLowerCase())
          ) {
            existing.add(val.toLowerCase());
            additions.push({
              code: val,
              name: label,
              nativeName: label,
              dir: getLanguageDir(val),
            });
          }
        });
        return additions.length > 0 ? [...prev, ...additions] : prev;
      });
    };

    const initWidget = () => {
      const container = document.getElementById('google_translate_element');
      if (!container || !window.google?.translate?.TranslateElement) return;
      if (!container.querySelector('select.goog-te-combo')) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: SOURCE_LANGUAGE,
            autoDisplay: false,
            multilanguagePage: true,
          },
          'google_translate_element',
        );
      }

      // Wait briefly for Google to populate the <select> options
      let attempts = 0;
      const poll = window.setInterval(() => {
        attempts += 1;
        const select = getTranslateSelect();
        if (select && select.options.length > 1) {
          window.clearInterval(poll);
          mergeDynamicLanguages();
          const stored =
            window.localStorage.getItem(LANGUAGE_STORAGE_KEY) || SOURCE_LANGUAGE;
          if (stored !== SOURCE_LANGUAGE) {
            setGoogTransCookie(stored);
            triggerGoogleTranslate(stored);
          }
        } else if (attempts >= 40) {
          window.clearInterval(poll);
        }
      }, 200);
    };

    // Set cookie early if user previously picked a non-source language
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (saved && saved !== SOURCE_LANGUAGE) {
      setGoogTransCookie(saved);
    }

    window.googleTranslateElementInit = initWidget;

    if (window.google?.translate?.TranslateElement) {
      initWidget();
    } else if (!document.getElementById(GT_SCRIPT_ID)) {
      const script = document.createElement('script');
      script.id = GT_SCRIPT_ID;
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.head.appendChild(script);
    }

    return () => {
      if (retryTimerRef.current !== null) {
        window.clearInterval(retryTimerRef.current);
      }
    };
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => searchInputRef.current?.focus(), 40);
    const onOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const currentLang = useMemo(
    () => findLanguageByCode(selectedCode, languages),
    [selectedCode, languages],
  );

  const filteredLanguages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q),
    );
  }, [languages, query]);

  const handleSelectLanguage = (lang: LanguageOption) => {
    setOpen(false);
    setQuery('');
    setSelectedCode(lang.code);
    applyDocumentDirection(lang.code);
    setGoogTransCookie(lang.code);

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang.code);
    } catch {
      // Ignore storage failures
    }

    if (retryTimerRef.current !== null) {
      window.clearInterval(retryTimerRef.current);
      retryTimerRef.current = null;
    }

    // Apply immediately without reloading the page
    const applied = triggerGoogleTranslate(lang.code);
    if (!applied) {
      setIsApplying(true);
      let attempts = 0;
      retryTimerRef.current = window.setInterval(() => {
        attempts += 1;
        if (triggerGoogleTranslate(lang.code) || attempts >= 30) {
          if (retryTimerRef.current !== null) {
            window.clearInterval(retryTimerRef.current);
            retryTimerRef.current = null;
          }
          setIsApplying(false);
        }
      }, 200);
    } else {
      setIsApplying(true);
      window.setTimeout(() => setIsApplying(false), 500);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative notranslate shrink-0"
      translate="no"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select language: ${currentLang.name}`}
        className="inline-flex items-center gap-1.5 sm:gap-2 h-9 px-2.5 sm:px-3 rounded-lg border border-[#dfe7e3] bg-white hover:bg-[#edf3f0] text-[#152d2b] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
      >
        <Globe
          size={15}
          className={`text-[#064e3b] shrink-0 ${isApplying ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span className="hidden sm:inline max-w-[96px] truncate">
          {currentLang.nativeName}
        </span>
        <span className="sm:hidden font-mono text-[11px] uppercase">
          {currentLang.code.split('-')[0]}
        </span>
        <ChevronDown
          size={14}
          className={`text-[#697d78] transition-transform duration-150 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose display language"
          className="animate-panel-fade absolute end-0 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-[#dfe7e3] shadow-[0_18px_40px_rgba(6,78,59,0.14)] overflow-hidden z-50 text-start"
        >
          {/* Search Input */}
          <div className="p-2.5 border-b border-[#edf2ef] bg-[#f8fbf9]">
            <div className="relative">
              <Search
                size={14}
                className="absolute start-3 top-1/2 -translate-y-1/2 text-[#748883]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search any language..."
                className="w-full h-9 ps-8 pe-8 rounded-lg border border-[#dfe7e3] bg-white text-xs text-[#152d2b] placeholder:text-[#7e918d]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute end-2 top-1/2 -translate-y-1/2 p-0.5 text-[#7e918d] hover:text-[#152d2b]"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Language List */}
          <ul
            role="listbox"
            aria-label="Available languages"
            className="max-h-72 overflow-y-auto p-1.5 space-y-0.5"
          >
            {filteredLanguages.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-[#697d78]">
                No matching language found
              </li>
            ) : (
              filteredLanguages.map((lang) => {
                const isSelected =
                  lang.code.toLowerCase() === currentLang.code.toLowerCase();
                return (
                  <li key={lang.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelectLanguage(lang)}
                      className={`w-full px-3 py-2 rounded-lg flex items-center justify-between gap-2 text-start transition-colors ${
                        isSelected
                          ? 'bg-[#e6f4ef] text-[#064e3b] font-semibold'
                          : 'text-[#152d2b] hover:bg-[#f4f7f5]'
                      }`}
                    >
                      <span className="min-w-0 flex-1 flex flex-col leading-tight">
                        <span className="text-xs font-medium truncate">
                          {lang.nativeName}
                        </span>
                        {lang.nativeName !== lang.name && (
                          <span className="text-[11px] text-[#697d78] truncate mt-0.5">
                            {lang.name}
                          </span>
                        )}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        <span className="font-mono text-[10px] uppercase text-[#748883]">
                          {lang.dir}
                        </span>
                        {isSelected && (
                          <Check size={14} className="text-[#064e3b]" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
