'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'es' : 'en');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={toggleLanguage}
        variant="outline"
        size="lg"
        className="rounded-full shadow-lg border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-all duration-300 px-6 h-12 flex items-center gap-2 group bg-background/80 backdrop-blur-md"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 font-bold tracking-widest"
          >
            {lang === 'en' ? (
              <>
                <span className="text-xl">🇪🇸</span>
                <span>ES</span>
              </>
            ) : (
              <>
                <span className="text-xl">🇬🇧</span>
                <span>EN</span>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </Button>
    </div>
  );
}
