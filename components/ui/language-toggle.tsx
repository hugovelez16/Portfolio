'use client';

import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        className="relative flex items-center h-11 rounded-full p-1 cursor-pointer shadow-lg backdrop-blur-md select-none"
        style={{
          background: "hsl(var(--background) / 0.9)",
          border: "1.5px solid color-mix(in srgb, var(--vesotel, #E63946) 40%, transparent)",
          width: "112px",
        }}
        onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
        role="switch"
        aria-checked={lang === 'en'}
        aria-label="Toggle language"
      >
        {/* Sliding pill */}
        <motion.div
          className="absolute top-1 h-9 w-[50px] rounded-full shadow-md"
          style={{ background: "var(--vesotel, #E63946)" }}
          animate={{ left: lang === 'en' ? "4px" : "calc(100% - 54px)" }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />

        {/* EN label */}
        <span
          className="relative z-10 flex items-center justify-center gap-1 w-[50px] text-xs font-bold tracking-widest transition-colors duration-200"
          style={{ color: lang === 'en' ? '#fff' : 'var(--vesotel, #E63946)' }}
        >
          <span className="text-sm">🇬🇧</span>
          <span>EN</span>
        </span>

        {/* ES label */}
        <span
          className="relative z-10 flex items-center justify-center gap-1 w-[50px] text-xs font-bold tracking-widest transition-colors duration-200"
          style={{ color: lang === 'es' ? '#fff' : 'var(--vesotel, #E63946)' }}
        >
          <span className="text-sm">🇪🇸</span>
          <span>ES</span>
        </span>
      </div>
    </div>
  );
}
