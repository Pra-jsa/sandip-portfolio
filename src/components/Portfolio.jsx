import { motion } from "framer-motion";
import { ArrowUpRight, Car, Bike, Rocket, Globe, Package, Handshake } from "lucide-react";
import Reveal from "./Reveal";
import { PORTFOLIO_ITEMS } from "../data/content";

const ICONS = {
  "mg-ev": Car,
  "zontes-bike": Bike,
  "startup-promo": Rocket,
  "website-review": Globe,
  "product-showcase": Package,
  "brand-collab": Handshake,
};

function PortfolioCard({ item, index }) {
  const Icon = ICONS[item.id] || Package;
  const accentText = item.accent === "brass" ? "text-brass" : "text-sage-light";
  const accentBorder =
    item.accent === "brass" ? "hover:border-brass/40" : "hover:border-sage/40";
  const accentGlow =
    item.accent === "brass"
      ? "group-hover:shadow-[0_0_40px_-12px_rgba(201,169,97,0.35)]"
      : "group-hover:shadow-[0_0_40px_-12px_rgba(124,139,122,0.35)]";

  return (
    <Reveal delay={(index % 3) * 0.08}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative h-full rounded-2xl glass-card border border-white/[0.06] ${accentBorder} ${accentGlow} transition-all duration-500 slate-corner`}
      >
        {/* top bar - slate style */}
        <div className="flex items-center justify-between px-5 pt-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {item.tag}
          </span>
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.2em] ${accentText} border border-current/30 rounded-full px-2.5 py-1`}
          >
            {item.duration}
          </span>
        </div>

        <div className="px-5 pt-6 pb-7">
          <div
            className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.06] mb-5 ${accentText}`}
          >
            <Icon size={20} strokeWidth={1.5} />
          </div>

          <h3 className="font-display text-2xl text-paper leading-tight mb-3 group-hover:text-brass transition-colors duration-300">
            {item.title}
          </h3>
          <p className="text-sm text-muted leading-relaxed mb-5">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {item.meta.map((m) => (
              <span
                key={m}
                className="font-mono text-[10px] uppercase tracking-wider text-paper/70 bg-white/[0.04] rounded-full px-3 py-1.5"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight size={18} className={accentText} />
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Selected Work</span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl mt-4 leading-[1.05] tracking-tight">
            A reel built for <span className="italic text-brass">brand partners.</span>
          </h2>
          <p className="mt-5 text-muted text-lg leading-relaxed">
            A look at the formats that perform &mdash; from full vehicle
            reviews to fast-turnaround product showcases.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <PortfolioCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
