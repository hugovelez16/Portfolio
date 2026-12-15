'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Dictionary } from '../lib/i18n/types';
import { en } from '../lib/i18n/en';
import { es } from '../lib/i18n/es';

type Language = 'en' | 'es';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
  cvPath: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('portfolio-lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
      // Lectura tras montar: evita desajuste de hidratacion en el export estatico.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(savedLang);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('portfolio-lang', newLang);
  };

  const t = lang === 'en' ? en : es;
  const cvPath = lang === 'en' 
    ? '/assets/CV_Hugo_Velez_EN.pdf' 
    : '/assets/CV_Hugo_Velez.pdf';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, cvPath }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
