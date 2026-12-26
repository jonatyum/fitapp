import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_LANG, isLang, type Lang } from "./languages";
import { UI, type UIKey } from "./ui";
import { tVocab } from "./vocab";

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** UI string, with optional {n} interpolation. */
  t: (key: UIKey, vars?: Record<string, string | number>) => string;
  /** Translate a dataset category value (body part / muscle / equipment). */
  tv: (value: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

const STORAGE_KEY = "fitapp:language";

function initialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  const lang: Lang = stored && isLang(stored) ? stored : DEFAULT_LANG;
  // Se aplica ya, no en el efecto: index.html sirve lang="es" y sin esto un
  // usuario en inglés tiene el documento mal etiquetado hasta el primer commit.
  document.documentElement.lang = lang;
  return lang;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(STORAGE_KEY, next);
    setLangState(next);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => {
        let s = UI[lang][key] ?? UI.en[key] ?? key;
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
        return s;
      },
      tv: (v) => tVocab(v, lang),
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
