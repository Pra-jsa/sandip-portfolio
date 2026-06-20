import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between rounded-2xl transition-all duration-500 ${
          scrolled ? "glass shadow-lg shadow-black/30 py-2.5 px-5 sm:px-6" : ""
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 group"
          aria-label="Back to top"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-blink absolute inline-flex h-full w-full rounded-full bg-brass" />
          </span>
          <span className="font-display text-lg sm:text-xl tracking-tight text-paper group-hover:text-brass transition-colors">
            Sandip Acharya
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-wider uppercase text-muted hover:text-brass transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-brass transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-brass/40 px-5 py-2 font-mono text-xs uppercase tracking-wider text-brass hover:bg-brass hover:text-ink transition-all duration-300"
        >
          Work With Me
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-paper p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden mx-4 mt-2 overflow-hidden rounded-2xl glass"
          >
            <nav className="flex flex-col p-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="font-mono text-sm uppercase tracking-wider text-paper hover:text-brass py-3 border-b border-white/5 last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-3 text-center rounded-full bg-brass text-ink font-mono text-xs uppercase tracking-wider py-3"
              >
                Work With Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
