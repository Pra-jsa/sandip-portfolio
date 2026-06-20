import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "../data/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Testimonials</span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl mt-4 leading-[1.05] tracking-tight">
            What partners <span className="italic text-brass">are saying.</span>
          </h2>
          <p className="mt-5 text-muted text-base leading-relaxed">
            Placeholder quotes &mdash; ready to be replaced with feedback from
            real campaigns.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="h-full rounded-2xl glass-card border border-white/[0.06] p-7 flex flex-col">
                <Quote
                  size={28}
                  strokeWidth={1.5}
                  className="text-brass/50 mb-5"
                />
                <p className="text-paper/90 leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 pt-5 border-t border-surface-border">
                  <p className="font-display text-base text-paper">{t.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brass mt-1">
                    {t.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
