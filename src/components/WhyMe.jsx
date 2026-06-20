import Reveal from "./Reveal";
import { WHY_BRANDS } from "../data/content";

export default function WhyMe() {
  return (
    <section id="why-me" className="relative py-28 sm:py-36 bg-surface/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-[0.4fr,0.6fr] gap-12 lg:gap-16">
          <Reveal>
            <span className="eyebrow">Why Brands Work With Me</span>
            <h2 className="font-display font-medium text-4xl sm:text-5xl mt-4 leading-[1.05] tracking-tight">
              Built for <span className="italic text-brass">long-term trust.</span>
            </h2>
            <p className="mt-5 text-muted text-lg leading-relaxed max-w-sm">
              Campaigns work best when the audience can't tell where the
              content ends and the recommendation begins.
            </p>
          </Reveal>

          <div className="divide-y divide-surface-border border-t border-surface-border">
            {WHY_BRANDS.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.06}>
                <div className="group flex items-start gap-6 py-6 hover:pl-2 transition-all duration-300">
                  <span className="font-mono text-xs text-brass/70 pt-1.5 w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-paper group-hover:text-brass transition-colors duration-300">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-muted text-sm sm:text-base leading-relaxed max-w-xl">
                      {point.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
