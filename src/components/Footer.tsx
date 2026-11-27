import React from "react";
import { motion } from "framer-motion";

const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M16.5 3c.5 2.4 2.1 4 4.5 4.4v2.7c-1.6.1-3-.4-4.5-1.3v6.4a6.5 6.5 0 1 1-6.5-6.5c.3 0 .7 0 1 .1v2.9a3.6 3.6 0 1 0 2.5 3.4V3h3Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M4 4h4.2l4 5.6L16.8 4H20l-6.2 7.3L20.4 20h-4.2l-4.4-6.1L7.2 20H4l6.6-7.8L4 4Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M6.5 9.5H3.8V20h2.7V9.5ZM5.1 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM20.2 20h-2.7v-5.5c0-1.5-.5-2.5-1.8-2.5-1 0-1.5.7-1.8 1.3-.1.2-.1.5-.1.8V20h-2.7s.1-9.3 0-10.5h2.7v1.5c.4-.6 1.2-1.7 3-1.7 2.2 0 3.8 1.4 3.8 4.5V20Z" />
      </svg>
    ),
  },
];

const columns = [
  {
    title: "Produit",
    items: ["Application mobile", "Carte interactive", "Paiement Wave", "Orange Money"],
  },
  {
    title: "Zones",
    items: ["Plateau", "Almadies", "Mermoz", "Ouakam"],
  },
  {
    title: "Aide",
    items: ["Centre d'aide", "Sécurité", "Incidents", "Contact"],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#07101c]">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_top,_rgba(64,224,208,0.18),_transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF]">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0A1628]" fill="currentColor">
                  <path d="M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 11l2-5h4l1.5 3H18v2h-2.5l-1-2H11l-1 2H8.5Z" />
                </svg>
              </span>
              <span className="font-display text-2xl font-bold text-white">
                DAK<span className="text-[#40E0D0]">GO</span>
              </span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm mb-6">
              La mobilité électrique en libre-service à Dakar. Trottinettes et scooters
              connectés, paiement Mobile Money, trajets fluides dans toute la capitale.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-[#0A1628] hover:bg-[#40E0D0] hover:border-[#40E0D0] transition-colors"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#40E0D0] mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#top"
                      className="text-sm text-white/55 hover:text-[#FFA500] transition-colors inline-flex items-center gap-1 group"
                    >
                      <span className="h-px w-0 bg-[#FFA500] transition-all group-hover:w-3" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 text-center sm:text-left">
            © 2026 DAKGO Sénégal. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-white/45">
            <a href="#top" className="hover:text-white transition-colors">
              Mentions légales
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Confidentialité
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              CGU
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
