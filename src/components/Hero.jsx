import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import profileImg from "../assets/sandip-profile.png";
import { PROFILE } from "../data/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center pt-32 pb-20 sm:pt-36 overflow-hidden"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brass/[0.07] blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-sage/[0.06] blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8 grid lg:grid-cols-[1.1fr,0.9fr] gap-12 lg:gap-8 items-center">
        {/* Text column */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-blink absolute inline-flex h-full w-full rounded-full bg-red-500" />
            </span>
            <span className="eyebrow">On Air &mdash; {PROFILE.title}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] tracking-tight text-paper"
          >
            Sandip
            <br />
            <span className="italic font-light text-brass">Acharya</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-lg sm:text-xl text-muted leading-relaxed"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brass text-ink font-mono text-xs uppercase tracking-wider px-7 py-4 hover:bg-brass-light transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(201,169,97,0.5)]"
            >
              Work With Me
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 text-paper font-mono text-xs uppercase tracking-wider px-7 py-4 hover:border-brass/50 hover:text-brass transition-all duration-300"
            >
              View Portfolio
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            <span>EST. Content Creator</span>
            <span className="h-px w-8 bg-surface-border" />
            <span>Based in Nepal</span>
          </motion.div>
        </div>

        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
            {/* corner brackets, larger, static */}
            <span className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-brass/70 rounded-tl-sm z-20" />
            <span className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-brass/70 rounded-br-sm z-20" />

            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40 z-10" />
            <img
              src={profileImg}
              alt="Sandip Acharya, content creator"
              className="w-full h-full object-cover object-top"
            />

            {/* timecode chip */}
            <div className="absolute top-5 right-5 z-20 glass rounded-full px-3.5 py-1.5 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-blink" />
              <span className="font-mono text-[10px] tracking-wider text-paper">
                REC
              </span>
            </div>

            {/* bottom info bar */}
            <div className="absolute bottom-5 left-5 right-5 z-20 glass rounded-xl px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-display text-base text-paper leading-none">
                  {PROFILE.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-brass mt-1">
                  {PROFILE.title}
                </p>
              </div>
              <div className="font-mono text-[10px] text-muted text-right leading-tight">
                <p>2 Channels</p>
                <p>+ Instagram</p>
              </div>
            </div>
          </div>

          {/* Floating accent ring */}
          <div className="absolute -z-10 -bottom-6 -left-6 w-32 h-32 rounded-full border border-brass/20 hidden lg:block" />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted hover:text-brass transition-colors"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
