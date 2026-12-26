import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Instagram, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

const INTENT_SUBJECTS = [
  { key: 'BUILD', label: 'PROJECT BUILD', subject: 'Project Inquiry — Build Together' },
  { key: 'SPEAK', label: 'SPEAKING', subject: 'Speaking / Event Invitation' },
  { key: 'COLLAB', label: 'TECHNICAL', subject: 'Technical Discussion / Experiment' },
  { key: 'HELLO', label: 'GENERAL', subject: 'Hello from Portfolio' },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState(INTENT_SUBJECTS[0]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method for restricted clipboard contexts
      const input = document.createElement('textarea');
      input.value = PROFILE.email;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(selectedIntent.subject)}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip border-b border-[#333333] bg-[#080808] py-24 md:py-32 lg:py-36"
    >
      {/* Ambient accent wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(114,255,0,0.06)_0%,transparent_45%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="contact-heading">
          <SectionHeader
            index="08"
            code="DIRECT_CHANNEL"
            heading="LET'S BUILD SOMETHING."
            eyebrow="OPEN FOR SERIOUS WORK & CONVERSATIONS"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: High-Impact Email CTA */}
          <Reveal className="flex flex-col justify-between gap-8 border border-[#333333] bg-[#111111] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#72FF00]">
                // DIRECT MAIL PROTOCOL
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#929292] sm:text-lg">
                Have a product that needs to be built properly, an ambitious technical idea, or a
                stage that shouldn&apos;t feel boring? Skip the dead contact forms and reach out
                directly.
              </p>

              {/* Selectable mailto intent pills */}
              <div className="mt-6">
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292]">
                  SELECT SUBJECT LINE:
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTENT_SUBJECTS.map((intent) => {
                    const active = selectedIntent.key === intent.key;
                    return (
                      <button
                        key={intent.key}
                        type="button"
                        onClick={() => setSelectedIntent(intent)}
                        className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                          active
                            ? 'border-[#72FF00] bg-[#72FF00] font-semibold text-[#080808]'
                            : 'border-[#333333] bg-[#080808] text-[#929292] hover:border-[#72FF00] hover:text-[#F1F1F1]'
                        }`}
                      >
                        {intent.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-3 border border-[#333333] bg-[#080808] p-4 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all font-mono text-sm text-[#F1F1F1] transition-colors hover:text-[#72FF00] sm:text-base"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className={`inline-flex shrink-0 items-center justify-center gap-2 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    copied
                      ? 'border-[#72FF00] bg-[#72FF00] font-semibold text-[#080808]'
                      : 'border-[#333333] bg-[#111111] text-[#F1F1F1] hover:border-[#72FF00] hover:text-[#72FF00]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED // OK</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>

              <motion.a
                whileHover={{ x: 4 }}
                transition={{ duration: 0.16 }}
                href={mailtoHref}
                className="group inline-flex w-full items-center justify-between border border-[#72FF00] bg-[#72FF00] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#080808] transition-colors hover:border-[#F1F1F1] hover:bg-[#F1F1F1] sm:text-sm"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4" />
                  <span>LAUNCH EMAIL — {selectedIntent.label}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </div>
          </Reveal>

          {/* Right: Social + Availability Readout */}
          <Reveal delay={0.08} className="flex flex-col gap-6 lg:col-span-5">
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 flex-col justify-between border border-[#333333] bg-[#111111] p-6 transition-colors hover:border-[#72FF00] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#72FF00]">
                  SOCIAL // INSTAGRAM
                </span>
                <Instagram className="h-5 w-5 text-[#929292] transition-colors group-hover:text-[#72FF00]" />
              </div>

              <div className="mt-8">
                <p className="display-tall text-3xl text-[#F1F1F1] transition-colors group-hover:text-[#72FF00] sm:text-4xl">
                  {PROFILE.instagramHandle}
                </p>
                <p className="mt-2 font-mono text-xs text-[#929292]">
                  Creative experiments, aesthetics, builds &amp; direct DMs.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F1F1F1] group-hover:text-[#72FF00]">
                <span>OPEN PROFILE</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>

            <div className="border border-[#333333] bg-[#111111] p-6 font-mono text-[11px] uppercase tracking-[0.16em]">
              <div className="flex items-center justify-between border-b border-[#333333] pb-3 text-[#929292]">
                <span>TRANSMISSION</span>
                <span className="flex items-center gap-2 text-[#72FF00]">
                  <span className="h-1.5 w-1.5 animate-pulse bg-[#72FF00]" aria-hidden="true" />
                  DIRECT ONLY
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed normal-case tracking-normal text-[#929292]">
                No fake submission banners. Email actions open your configured mail client directly
                so every message actually lands in the inbox.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
