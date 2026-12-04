import { createContext, useContext, useState } from 'react';
import { en } from '../data/translations/en.js';
import { ml } from '../data/translations/ml.js';

const LanguageContext = createContext(null);

const dictionaries = { en, ml };

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = dictionaries[lang] || en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

