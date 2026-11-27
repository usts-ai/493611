import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

const IMG = {
  hero: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
  scooter: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80",
  map: "https://images.unsplash.com/photo-1604357209793-fca5dca89f97?auto=format&fit=crop&w=1200&q=80",
  dakar: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80",
  city: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
  ev: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
  pay: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
  phone: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
  travel: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
};

const pins = [
  { id: 1, x: "22%", y: "38%", bat: 92, name: "DK-104" },
  { id: 2, x: "48%", y: "28%", bat: 67, name: "DK-218" },
  { id: 3, x: "68%", y: "52%", bat: 81, name: "DK-055" },
  { id: 4, x: "35%", y: "62%", bat: 44, name: "DK-301" },
  { id: 5, x: "78%", y: "33%", bat: 98, name: "DK-412" },
];

const steps = [
  {
    n: "01",
    title: "Localisez",
    text: "Ouvrez la carte et trouvez une trottinette ou un scooter près de vous à Dakar.",
  },
  {
    n: "02",
    title: "Scannez",
    text: "Scannez le QR code pour déverrouiller le véhicule via le boîtier IoT.",
  },
  {
    n: "03",
    title: "Roulez",
    text: "Suivez votre trajet en temps réel : durée, distance et itinéraire.",
  },
  {
    n: "04",
    title: "Payez",
    text: "Terminez en zone autorisée et payez avec Wave, Orange Money ou carte.",
  },
];

const features = [
  {
    title: "Flotte connectée",
    text: "GPS et IoT pour localiser, verrouiller et superviser chaque véhicule.",
    accent: "#40E0D0",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
      </svg>
    ),
  },
  {
    title: "Paiement local",
    text: "Wave et Orange Money intégrés pour des paiements instantanés au Sénégal.",
    accent: "#FFA500",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M7 14h3" />
      </svg>
    ),
  },
  {
    title: "Trajet live",
    text: "Suivi en direct de votre course et historique complet des locations.",
    accent: "#00BFFF",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 19V5M4 19h16M8 15l3-4 3 2 4-6" />
      </svg>
    ),
  },
  {
    title: "Sécurité IoT",
    text: "Déverrouillage sécurisé, zones autorisées et alertes incidents.",
    accent: "#DEB887",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3 4 7v5c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const tariffs = [
  {
    name: "Découverte",
    price: "150",
    unit: "FCFA / déblocage",
    detail: "+ 80 FCFA / min",
    perks: ["Trottinette électrique", "Zones Plateau & Almadies", "Paiement Mobile Money"],
    highlight: false,
  },
  {
    name: "Urbain",
    price: "200",
    unit: "FCFA / déblocage",
    detail: "+ 100 FCFA / min",
    perks: ["Scooter électrique", "Toute la flotte DAKGO", "Assistance prioritaire", "Historique détaillé"],
    highlight: true,
  },
  {
    name: "Pro",
    price: "9 900",
    unit: "FCFA / mois",
    detail: "Forfait 60 minutes",
    perks: ["Minutes incluses", "Tarif réduit hors forfait", "Support dédié"],
    highlight: false,
  },
];

const stats = [
  { value: 850, suffix: "+", label: "Véhicules actifs" },
  { value: 42, suffix: "k", label: "Trajets / mois" },
  { value: 98, suffix: "%", label: "Satisfaction" },
  { value: 12, suffix: "", label: "Quartiers couverts" },
];

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    let raf = 0;
    const tick = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return n;
}

const StatItem: React.FC<{ value: number; suffix: string; label: string; delay: number }> = ({
  value,
  suffix,
  label,
  delay,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const n = useCountUp(value, inView);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <div className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-gradient">
        {n}
        {suffix}
      </div>
      <div className="mt-2 text-xs sm:text-sm text-white/55 uppercase tracking-wider">{label}</div>
    </motion.div>
  );
};

const Home: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [activePin, setActivePin] = useState(2);
  const [rideOn, setRideOn] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setActivePin((p) => (p % pins.length) + 1);
    }, 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#0A1628] text-white">
      <Header />

      <section ref={heroRef} className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
        <motion.div style={{ y: yImg }} className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Trottinette électrique urbaine"
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/70 via-[#0A1628]/55 to-[#0A1628]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/40 to-transparent" />
          <div className="absolute inset-0 noise-overlay" />
        </motion.div>

        <motion.div
          style={{ opacity: opacityHero }}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-28 md:pt-24 md:pb-24"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-3 py-1.5 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#40E0D0]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#40E0D0]" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#40E0D0]">Disponible maintenant à Dakar</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.6rem] leading-[1.05] sm:text-6xl md:text-7xl font-extrabold tracking-tight"
            >
              Roulez libre.
              <br />
              <span className="text-gradient">Payez simple.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="mt-5 text-base sm:text-lg text-white/70 max-w-lg leading-relaxed"
            >
              Trottinettes et scooters électriques en libre-service. Localisez, scannez,
              déverrouillez et payez avec Wave ou Orange Money.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#app"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] px-7 py-3.5 text-sm sm:text-base font-bold text-[#0A1628] hover:scale-[1.03] transition-transform glow-orange"
              >
                Télécharger l{"'"}application
              </a>
              <a
                href="#carte"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:border-[#40E0D0] hover:text-[#40E0D0] transition-colors"
              >
                Voir la carte
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="hidden lg:block absolute right-8 xl:right-16 top-1/2 -translate-y-1/2"
          >
            <div className="float-y relative w-64">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#40E0D0]/40 to-[#FFA500]/20 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white/20 bg-[#0A1628]/80 backdrop-blur-xl p-4 shadow-2xl">
                <div className="rounded-2xl overflow-hidden aspect-[9/16] bg-[#07101c] relative">
                  <img src={IMG.map} alt="Carte de mobilité" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 map-grid" />
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className="text-xs font-semibold bg-black/40 backdrop-blur px-2 py-1 rounded-full">Plateau</span>
                    <span className="text-[10px] text-[#40E0D0] font-medium">5 proches</span>
                  </div>
                  {pins.slice(0, 3).map((p, i) => (
                    <div
                      key={p.id}
                      className="absolute scooter-pin"
                      style={{ left: `${20 + i * 28}%`, top: `${35 + (i % 2) * 18}%`, animationDelay: `${i * 0.4}s` }}
                    >
                      <div className="h-3 w-3 rounded-full bg-[#40E0D0] glow-cyan ring-4 ring-[#40E0D0]/25" />
                    </div>
                  ))}
                  <div className="absolute bottom-4 left-3 right-3 rounded-2xl bg-[#0A1628]/90 border border-white/10 p-3">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-white/60">Trajet en cours</span>
                      <span className="text-[#40E0D0] font-semibold">12:48</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#40E0D0] to-[#FFA500]"
                        animate={{ width: ["20%", "72%", "45%", "88%"] }}
                        transition={{ duration: 8, repeat: Infinity }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-[10px] text-white/50">
                      <span>2,4 km</span>
                      <span>450 FCFA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/40">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="h-8 w-5 rounded-full border border-white/30 flex justify-center pt-1.5"
          >
            <div className="h-1.5 w-1 rounded-full bg-[#40E0D0]" />
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 md:py-20 border-y border-white/5 bg-[#07101c]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} delay={i * 0.1} />
          ))}
        </div>
      </section>

      <section id="parcours" className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#40E0D0]/10 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mb-12 md:mb-16"
          >
            <p className="text-[#40E0D0] text-sm font-semibold uppercase tracking-widest mb-3">Parcours</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Quatre gestes.{" "}
              <span className="text-gradient">Zéro friction.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-transparent p-6 md:p-7 overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 text-7xl font-display font-extrabold text-white/[0.04] group-hover:text-[#40E0D0]/10 transition-colors">
                  {step.n}
                </div>
                <div className="text-[#FFA500] font-display text-sm font-bold mb-4">{step.n}</div>
                <h3 className="font-display text-xl font-bold mb-2 group-hover:text-[#40E0D0] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed">{step.text}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-[#40E0D0]/50 to-transparent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="carte" className="relative py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-[#00BFFF] text-sm font-semibold uppercase tracking-widest mb-3">Carte live</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-4 leading-tight">
                Votre flotte, sous les yeux, en temps réel
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Visualisez les véhicules disponibles autour de vous : batterie, distance et
                statut. Touchez un pin pour prévisualiser le déverrouillage.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["GPS IoT", "Batterie live", "Zones OK", "QR unlock"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setRideOn((v) => !v)}
                className={`rounded-full px-6 py-3 text-sm font-bold transition-all ${
                  rideOn
                    ? "bg-[#40E0D0] text-[#0A1628] glow-cyan"
                    : "bg-white/10 text-white hover:bg-white/15"
                }`}
              >
                {rideOn ? "Trajet simulé actif" : "Simuler un trajet"}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-[1.75rem] overflow-hidden border border-white/15 glow-cyan">
                <img src={IMG.city} alt="Carte urbaine Dakar" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#0A1628]/45 map-grid" />
                {pins.map((pin) => {
                  const active = activePin === pin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setActivePin(pin.id)}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                      style={{ left: pin.x, top: pin.y }}
                    >
                      <span className={`relative flex h-4 w-4 ${active ? "scale-125" : ""} transition-transform`}>
                        {active && (
                          <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#FFA500]" />
                        )}
                        <span
                          className={`relative inline-flex h-4 w-4 rounded-full ring-4 ${
                            active
                              ? "bg-[#FFA500] ring-[#FFA500]/30"
                              : "bg-[#40E0D0] ring-[#40E0D0]/25"
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}

                <AnimatePresence mode="wait">
                  {pins
                    .filter((p) => p.id === activePin)
                    .map((pin) => (
                      <motion.div
                        key={pin.id}
                        initial={{ opacity: 0, y: 12, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-64 rounded-2xl border border-white/15 bg-[#0A1628]/92 backdrop-blur-xl p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-display font-bold">{pin.name}</span>
                          <span className="text-xs text-[#40E0D0]">{pin.bat}% batterie</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 mb-3 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]"
                            style={{ width: `${pin.bat}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-white/50 mb-3">
                          <span>~180 m</span>
                          <span>Disponible</span>
                        </div>
                        <div className="rounded-xl bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-[#0A1628] text-center text-sm font-bold py-2.5">
                          Déverrouiller
                        </div>
                      </motion.div>
                    ))}
                </AnimatePresence>

                {rideOn && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <motion.path
                      d="M22 38 C 35 30, 45 45, 48 28 S 60 55, 68 52"
                      fill="none"
                      stroke="url(#rideGrad)"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                      strokeDasharray="2 1.5"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 2.2, ease: "easeInOut" }}
                    />
                    <defs>
                      <linearGradient id="rideGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop stopColor="#40E0D0" />
                        <stop offset="1" stopColor="#FFA500" />
                      </linearGradient>
                    </defs>
                  </svg>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="avantages" className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#0D47A1]/30 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
          >
            <p className="text-[#FFA500] text-sm font-semibold uppercase tracking-widest mb-3">Avantages</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold">
              Pensé pour Dakar
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {features.map((f, i) => (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(600px circle at var(--mx,50%) var(--my,50%), ${f.accent}18, transparent 40%)`,
                  }}
                />
                <div
                  className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10"
                  style={{ color: f.accent, background: `${f.accent}15` }}
                >
                  {f.icon}
                </div>
                <h3 className="relative font-display text-xl font-bold mb-2">{f.title}</h3>
                <p className="relative text-sm text-white/55 leading-relaxed">{f.text}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 md:mt-14 grid md:grid-cols-3 gap-4">
            {[
              { img: IMG.scooter, title: "Trottinettes agiles", sub: "Idéales pour le Plateau" },
              { img: IMG.ev, title: "Scooters électriques", sub: "Autonomie longue distance" },
              { img: IMG.dakar, title: "Esprit Teranga", sub: "Mobilité locale & inclusive" },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-56 sm:h-64 rounded-3xl overflow-hidden"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h4 className="font-display font-bold text-lg">{card.title}</h4>
                  <p className="text-sm text-white/60">{card.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="tarifs" className="relative py-16 md:py-24 bg-[#07101c]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-[#40E0D0] text-sm font-semibold uppercase tracking-widest mb-3">Tarifs</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3">
              Transparent. Local.
            </h2>
            <p className="text-white/55 text-sm sm:text-base">
              Déblocage + minute. Paiement Wave, Orange Money ou carte bancaire.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {tariffs.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-[1.75rem] p-6 md:p-8 flex flex-col ${
                  t.highlight
                    ? "bg-gradient-to-b from-[#40E0D0]/20 to-[#0A1628] border-2 border-[#40E0D0] glow-cyan"
                    : "bg-white/[0.04] border border-white/10"
                }`}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#FFA500] text-[#0A1628] text-[10px] font-bold uppercase tracking-wider px-3 py-1">
                    Populaire
                  </span>
                )}
                <h3 className="font-display text-lg font-bold mb-4">{t.name}</h3>
                <div className="mb-1">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold">{t.price}</span>
                </div>
                <p className="text-sm text-white/50 mb-1">{t.unit}</p>
                <p className="text-sm text-[#40E0D0] font-medium mb-6">{t.detail}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-white/70">
                      <svg className="w-4 h-4 mt-0.5 shrink-0 text-[#40E0D0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href="#app"
                  className={`rounded-full text-center py-3 text-sm font-bold transition-transform hover:scale-[1.03] ${
                    t.highlight
                      ? "bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-[#0A1628]"
                      : "bg-white/10 text-white hover:bg-white/15"
                  }`}
                >
                  Choisir
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="app" className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG.travel} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/92 to-[#0A1628]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[#FFA500] text-sm font-semibold uppercase tracking-widest mb-3">Application</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-5">
                L{"'"}expérience DAKGO dans votre poche
              </h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                Inscription rapide par téléphone, carte interactive, scan QR, suivi de trajet
                et historique des paiements — iOS et Android.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#top"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white text-[#0A1628] px-5 py-3.5 font-semibold hover:scale-[1.03] transition-transform"
                >
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                    <path d="M16.4 2s.2 1.7-1.1 3.3c-1.2 1.4-2.5 1.3-2.5 1.3s-.2-1.5 1.1-3.2C15.2 2 16.4 2 16.4 2Zm3.3 6.3c-1.8-.1-3.3 1-4.2 1-.9 0-2.2-1-3.7-.9-1.9 0-3.6 1.1-4.6 2.9-2 3.4-.5 8.4 1.4 11.2.9 1.3 2 2.8 3.4 2.7 1.4-.1 1.9-.8 3.5-.8s2.1.8 3.6.7c1.5-.1 2.4-1.3 3.3-2.6 1-1.5 1.4-3 1.4-3.1-.1 0-2.7-1-2.7-4.1 0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.6-2.1Z" />
                  </svg>
                  App Store
                </a>
                <a
                  href="#top"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-5 py-3.5 font-semibold hover:border-[#40E0D0] hover:text-[#40E0D0] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                    <path d="M3.2 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l.1.1 9.1-9.1v-.2L3.3 2.3l-.1.1Zm11.3 7.1-2.1 2.1 2.1 2.1 5-2.8c.6-.4.6-1 0-1.3l-5-2.9v2.8ZM13.5 12.8 11.2 15l6.3 6.3c.4-.1.7-.3 1-.6l.1-.1-5.1-7.8Zm0-1.6 5.1-7.8-.1-.1c-.3-.3-.6-.5-1-.6l-6.3 6.3 2.3 2.2Z" />
                  </svg>
                  Google Play
                </a>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={IMG.pay}
                  alt="Paiement mobile"
                  className="h-14 w-14 rounded-2xl object-cover border border-white/10"
                />
                <div>
                  <p className="text-sm font-semibold">Wave · Orange Money · Carte</p>
                  <p className="text-xs text-white/45">Paiements sécurisés, sans cash</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative flex justify-center"
            >
              <div className="absolute w-64 h-64 bg-[#40E0D0]/25 rounded-full blur-[80px]" />
              <div className="relative w-[240px] sm:w-[280px] rounded-[2.2rem] border-[6px] border-white/20 bg-[#0A1628] overflow-hidden shadow-2xl float-y">
                <img src={IMG.phone} alt="Application mobile DAKGO" className="w-full aspect-[9/19] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-[#0A1628]/40" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0A1628]" fill="currentColor">
                          <path d="M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 11l2-5h4l1.5 3H18v2h-2.5l-1-2H11l-1 2H8.5Z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-bold">Prêt à rouler</p>
                        <p className="text-[10px] text-white/50">3 véhicules à moins de 200 m</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 p-8 sm:p-12 md:p-14 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#0D47A1]/50 via-[#0A1628] to-[#40E0D0]/20" />
            <img src={IMG.scooter} alt="" className="absolute inset-0 w-full h-full object-cover opacity-15" />
            <div className="relative">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
                Dakar n{"'"}attend plus.
              </h2>
              <p className="text-white/65 max-w-lg mx-auto mb-8 text-sm sm:text-base">
                Rejoignez la mobilité électrique en libre-service. Téléchargez DAKGO et
                partez en moins d{"'"}une minute.
              </p>
              <a
                href="#app"
                className="inline-flex rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] px-8 py-4 text-sm sm:text-base font-bold text-[#0A1628] hover:scale-105 transition-transform glow-cyan"
              >
                Commencer maintenant
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
