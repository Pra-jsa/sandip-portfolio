import Reveal from "./Reveal";
import { NICHES, STATS } from "../data/content";

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-[0.4fr,0.6fr] gap-12 lg:gap-16">
          <Reveal>
            <span className="eyebrow">About</span>
            <h2 className="font-display font-medium text-4xl sm:text-5xl mt-4 leading-[1.05] tracking-tight">
              The person behind <span className="italic text-brass">the lens.</span>
            </h2>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="text-lg sm:text-xl text-paper/90 leading-relaxed">
                Sandip Acharya is a Nepal-based content creator who builds
                honest, well-produced stories across two YouTube channels and
                a growing Instagram audience. His work spans hands-on vehicle
                reviews, technology breakdowns, lifestyle content, startup
                features, product reviews, and brand promotions &mdash; each
                one shaped around what an audience actually wants to know
                before they buy, download, or invest their attention.
              </p>
              <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed">
                Every review starts with genuine curiosity rather than a
                script handed down by a brand. That approach is what keeps
                viewers watching to the end &mdash; and it's why partners come
                back for a second collaboration, not just the first.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-2.5">
              {NICHES.map((niche) => (
                <span
                  key={niche}
                  className="font-mono text-xs uppercase tracking-wider text-paper/80 border border-surface-border rounded-full px-4 py-2 hover:border-brass/50 hover:text-brass transition-colors duration-300"
                >
                  {niche}
                </span>
              ))}
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-surface-border rounded-2xl overflow-hidden">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-ink px-6 py-8 sm:py-10 text-center sm:text-left"
              >
                <p className="font-display text-4xl sm:text-5xl text-brass">
                  {stat.value}
                  <span className="text-2xl sm:text-3xl">{stat.suffix}</span>
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
