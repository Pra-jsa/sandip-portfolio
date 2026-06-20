import { motion } from "framer-motion";
import {
  Megaphone,
  Handshake,
  Star,
  Rocket,
  Globe,
  Car,
  Share2,
  Smartphone,
} from "lucide-react";
import Reveal from "./Reveal";
import { SERVICES } from "../data/content";

const ICONS = [Megaphone, Handshake, Star, Rocket, Globe, Car, Share2, Smartphone];

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Services</span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl mt-4 leading-[1.05] tracking-tight">
            Ways to <span className="italic text-brass">collaborate.</span>
          </h2>
          <p className="mt-5 text-muted text-lg leading-relaxed">
            Flexible formats, tailored to what your campaign actually needs.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={service.title} delay={(i % 4) * 0.07}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="group h-full rounded-2xl border border-surface-border bg-surface/40 p-6 hover:border-brass/40 hover:bg-surface-raised/60 transition-all duration-300"
                >
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="text-brass mb-5"
                  />
                  <h3 className="font-display text-lg text-paper mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
