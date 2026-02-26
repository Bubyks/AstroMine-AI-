import { useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const NAV_KEYS = [
  { key: "nav.idea", href: "#idea" },
  { key: "nav.about", href: "#about" },
  { key: "nav.asteroids", href: "#asteroids" },
  { key: "nav.news", href: "#news" },
  { key: "nav.map", href: "#map" },
  { key: "nav.pricing", href: "#pricing" },
  { key: "nav.contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-orbitron text-lg font-bold text-primary text-glow-cyan"
        >
          AstroMine AI
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_KEYS.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
            >
              {t(l.key)}
            </button>
          ))}
          <button
            onClick={() => setLang(lang === "en" ? "ru" : "en")}
            className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors border border-border/50 rounded-lg px-2.5 py-1.5"
          >
            <Globe size={14} />
            {lang === "en" ? "RU" : "EN"}
          </button>
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === "en" ? "ru" : "en")}
            className="flex items-center gap-1 text-xs font-mono text-muted-foreground border border-border/50 rounded-lg px-2 py-1.5"
          >
            <Globe size={12} />
            {lang === "en" ? "RU" : "EN"}
          </button>
          <button
            className="text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border/50 overflow-hidden"
          >
            <div className="flex flex-col gap-2 p-4">
              {NAV_KEYS.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-left text-sm text-muted-foreground hover:text-primary transition-colors py-2 font-mono"
                >
                  {t(l.key)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
