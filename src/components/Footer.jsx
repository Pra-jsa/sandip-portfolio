import { Mail } from "lucide-react";
import { PROFILE, NAV_LINKS } from "../data/content";
import { InstagramIcon, YoutubeIcon } from "./icons/BrandIcons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-surface-border py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <a href="#top" className="font-display text-2xl text-paper">
              Sandip Acharya
            </a>
            <p className="mt-2 text-sm text-muted max-w-xs">
              {PROFILE.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-muted hover:text-brass transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-surface-border text-muted hover:text-brass hover:border-brass/40 transition-colors"
            >
              <Mail size={16} strokeWidth={1.5} />
            </a>
            <a
              href={PROFILE.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-surface-border text-muted hover:text-brass hover:border-brass/40 transition-colors"
            >
              <InstagramIcon size={16} strokeWidth={1.5} />
            </a>
            <a
              href={PROFILE.social.youtube1.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube — Nepali Anubhav"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-surface-border text-muted hover:text-brass hover:border-brass/40 transition-colors"
            >
              <YoutubeIcon size={16} strokeWidth={1.5} />
            </a>
            <a
              href={PROFILE.social.youtube2.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube — Sandip Acharya"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-surface-border text-muted hover:text-brass hover:border-brass/40 transition-colors"
            >
              <YoutubeIcon size={16} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[11px] text-muted">
            &copy; {year} Sandip Acharya. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-muted">
            Available for sponsorships &amp; collaborations
          </p>
        </div>
      </div>
    </footer>
  );
}
