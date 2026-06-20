import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Send, Check } from "lucide-react";
import Reveal from "./Reveal";
import { PROFILE } from "../data/content";
import { InstagramIcon, YoutubeIcon } from "./icons/BrandIcons";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject || `Collaboration inquiry from ${form.name}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "w-full bg-surface/60 border border-surface-border rounded-xl px-4 py-3.5 text-sm text-paper placeholder:text-muted/70 focus:border-brass/50 focus:bg-surface-raised/60 outline-none transition-colors duration-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-wider text-muted block mb-2">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-wider text-muted block mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@brand.com"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="font-mono text-[11px] uppercase tracking-wider text-muted block mb-2">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="Brand collaboration / Sponsorship / Product review"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-wider text-muted block mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me a bit about your brand and what you have in mind..."
          className={`${inputClass} resize-none`}
        />
      </div>
      <motion.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brass text-ink font-mono text-xs uppercase tracking-wider px-7 py-4 hover:bg-brass-light transition-colors duration-300 hover:shadow-[0_0_30px_-5px_rgba(201,169,97,0.5)]"
      >
        {sent ? (
          <>
            <Check size={15} /> Opening your email app
          </>
        ) : (
          <>
            <Send size={15} /> Send Message
          </>
        )}
      </motion.button>
    </form>
  );
}

export default function Contact() {
  const socials = [
    {
      icon: Mail,
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    {
      icon: InstagramIcon,
      label: "Instagram",
      value: PROFILE.social.instagram.handle,
      href: PROFILE.social.instagram.url,
    },
    {
      icon: YoutubeIcon,
      label: PROFILE.social.youtube1.label,
      value: PROFILE.social.youtube1.handle,
      href: PROFILE.social.youtube1.url,
    },
    {
      icon: YoutubeIcon,
      label: PROFILE.social.youtube2.label,
      value: PROFILE.social.youtube2.handle,
      href: PROFILE.social.youtube2.url,
    },
  ];

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl mt-4 leading-[1.05] tracking-tight">
            Let's build something <span className="italic text-brass">worth watching.</span>
          </h2>
          <p className="mt-5 text-muted text-lg leading-relaxed">
            Open to sponsorships, brand collaborations, startup features, and
            product or vehicle reviews. Reach out directly, or use the form.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[0.45fr,0.55fr] gap-6">
          <Reveal delay={0.1} className="space-y-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between rounded-2xl border border-surface-border bg-surface/40 px-6 py-5 hover:border-brass/40 hover:bg-surface-raised/60 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] text-brass">
                    <s.icon size={18} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {s.label}
                    </p>
                    <p className="text-paper text-sm mt-0.5">{s.value}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted group-hover:text-brass group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-2xl glass-card border border-white/[0.06] p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
