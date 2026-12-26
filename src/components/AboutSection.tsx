import { PORTRAITS, PROFILE } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

export function AboutSection() {
  const aboutPortrait = PORTRAITS[1]; // Urban Reverie

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-[#333333] bg-[#080808] py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="about-heading">
          <SectionHeader
            index="02"
            code="IDENTITY_DOSSIER"
            heading="BEYOND THE INTERFACE."
            eyebrow="ENGINEER / CREATOR / INDIVIDUAL"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Monochrome Portrait + Identity Card */}
          <Reveal className="lg:col-span-5">
            <div className="relative border border-[#333333] bg-[#111111] p-3">
              {/* Technical bracket marks */}
              <span aria-hidden="true" className="absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#72FF00]" />
              <span aria-hidden="true" className="absolute -right-px -bottom-px h-4 w-4 border-r-2 border-b-2 border-[#72FF00]" />

              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                <span>{aboutPortrait.code} // DOSSIER</span>
                <span className="text-[#72FF00]">URBAN_REVERIE</span>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#333333] bg-[#080808]">
                <img
                  src={aboutPortrait.src}
                  alt={aboutPortrait.alt}
                  width={aboutPortrait.width}
                  height={aboutPortrait.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: aboutPortrait.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent"
                />
                <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="bg-[#080808]/85 px-2 py-1 text-[#F1F1F1]">
                    {PROFILE.fullName}
                  </span>
                  <span className="bg-[#72FF00] px-2 py-1 font-semibold text-[#080808]">
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              {/* Compact identity strip */}
              <dl className="mt-3 grid grid-cols-2 gap-px border border-[#333333] bg-[#333333] font-mono text-[10px] uppercase tracking-[0.16em]">
                <div className="bg-[#080808] p-3">
                  <dt className="text-[#929292]">DISCIPLINE</dt>
                  <dd className="mt-1 text-[#F1F1F1]">ECE STUDENT</dd>
                </div>
                <div className="bg-[#080808] p-3">
                  <dt className="text-[#929292]">SOCIAL ID</dt>
                  <dd className="mt-1 break-all text-[#72FF00]">{PROFILE.instagramHandle}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Right Column: Narrative + Technical Status Panel */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <Reveal delay={0.08} className="space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#72FF00]">
                // PROFILE OVERVIEW
              </p>

              <p className="text-xl leading-snug font-medium text-[#F1F1F1] sm:text-2xl md:text-[1.65rem]">
                Achyut R M is an Electronics and Communication Engineering student building at the
                collision point of software engineering, artificial intelligence, hardware, and
                unfiltered visual identity.
              </p>

              <div className="space-y-4 text-sm leading-relaxed text-[#929292] sm:text-base">
                <p>
                  Most portfolios separate the engineer from the person. That split makes sense for
                  templates; it doesn&apos;t fit how I actually operate. I write full-stack
                  applications and ship them independently, train and experiment with models in
                  PyTorch and TensorFlow, automate repetitive friction using Bash and PowerShell,
                  and work with microcontrollers and digital electronics when the problem needs to
                  leave the screen.
                </p>
                <p>
                  I am actively exploring cybersecurity and Power Query workflows alongside
                  longer-term technical research — currently working towards obtaining a provisional
                  patent. Every project inside this archive was taken from raw concept through
                  interface design, engineering, deployment, and polish without a team standing
                  behind it.
                </p>
                <p>
                  Outside the terminal: stage speaking to rooms that actually stay awake,
                  powerlifting, weight training, calisthenics, digital content creation, and an
                  obsession with sharp aesthetics.
                </p>
              </div>
            </Reveal>

            {/* Technical Status Panel */}
            <Reveal delay={0.14}>
              <div className="border border-[#333333] bg-[#111111]">
                <div className="flex items-center justify-between border-b border-[#333333] bg-[#1A1A1A] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-2 text-[#F1F1F1]">
                    <span className="h-1.5 w-1.5 bg-[#72FF00]" aria-hidden="true" />
                    TECHNICAL STATUS PANEL
                  </span>
                  <span className="text-[#72FF00]">SYNC_OK</span>
                </div>

                <dl className="divide-y divide-[#333333]">
                  {PROFILE.statusPanel.map((row, idx) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 px-4 py-3.5 transition-colors hover:bg-[#1A1A1A]/70 sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <dt className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292] sm:col-span-4">
                        <span className="text-[#72FF00]/80">0{idx + 1}</span>
                        <span>{row.label}</span>
                      </dt>
                      <dd className="font-mono text-xs text-[#F1F1F1] sm:col-span-8 sm:text-sm">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
