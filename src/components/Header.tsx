import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Comment ça marche", href: "#parcours" },
  { label: "Carte", href: "#carte" },
  { label: "Avantages", href: "#avantages" },
  { label: "Tarifs", href: "#tarifs" },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A1628]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] glow-cyan">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0A1628]" fill="currentColor">
                <path d="M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 11l2-5h4l1.5 3H18v2h-2.5l-1-2H11l-1 2H8.5Z" />
              </svg>
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-white group-hover:text-[#40E0D0] transition-colors">
              DAK<span className="text-[#40E0D0]">GO</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors group"
              >
                {link.label}
                <span className="absolute left-4 right-4 bottom-1 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#40E0D0] to-[#FFA500] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#app"
              className="text-sm font-medium text-white/80 hover:text-[#40E0D0] transition-colors px-3 py-2"
            >
              Se connecter
            </a>
            <a
              href="#app"
              className="relative overflow-hidden rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] px-5 py-2.5 text-sm font-semibold text-[#0A1628] hover:scale-105 transition-transform glow-orange"
            >
              Télécharger
            </a>
          </div>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex flex-col justify-center gap-1.5 w-10 h-10 rounded-lg border border-white/15 bg-white/5"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 mx-auto bg-[#40E0D0]"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-5 mx-auto bg-white"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 mx-auto bg-[#FFA500]"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0A1628]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-white/90 hover:bg-white/5 hover:text-[#40E0D0] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#app"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] px-4 py-3 text-center font-semibold text-[#0A1628]"
              >
                Télécharger l{"'"}app
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
