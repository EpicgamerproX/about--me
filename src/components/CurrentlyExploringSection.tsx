import { CURRENTLY_EXPLORING, type ExplorationStatus } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

const STATUS_META: Record<
  ExplorationStatus,
  { symbol: string; classes: string; label: string }
> = {
  EXPLORING: {
    symbol: '◇',
    classes: 'border-[#929292] text-[#F1F1F1] bg-[#111111]',
    label: 'EXPLORING',
  },
  BUILDING: {
    symbol: '◆',
    classes: 'border-[#72FF00] text-[#72FF00] bg-[#72FF00]/10',
    label: 'BUILDING',
  },
  'IN PROGRESS': {
    symbol: '▲',
    classes: 'border-[#F1F1F1] text-[#080808] bg-[#F1F1F1]',
    label: 'IN PROGRESS',
  },
};

export function CurrentlyExploringSection() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="industrial-grid relative border-b border-[#333333] bg-[#080808] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div id="exploring-heading">
          <SectionHeader
            index="07"
            code="ACTIVE_LAB_TRACKS"
            heading="IN DEVELOPMENT."
            eyebrow="LIVE RESEARCH & LEARNING"
          />
        </div>

        {/* Status Legend (never relies on color alone) */}
        <div className="mb-6 flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292]">
          <span>STATUS KEY:</span>
          {Object.values(STATUS_META).map((meta) => (
            <span key={meta.label} className="inline-flex items-center gap-1.5 text-[#F1F1F1]">
              <span aria-hidden="true" className="text-[#72FF00]">
                {meta.symbol}
              </span>
              <span>{meta.label}</span>
            </span>
          ))}
        </div>

        <div className="border-t border-[#333333]">
          {CURRENTLY_EXPLORING.map((item, idx) => {
            const status = STATUS_META[item.status];
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="group grid grid-cols-1 items-start gap-4 border-b border-[#333333] bg-[#080808]/90 px-4 py-6 transition-colors hover:bg-[#111111] sm:px-6 md:grid-cols-12 md:items-center md:gap-6">
                  <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] md:col-span-2">
                    <span className="text-[#72FF00]">{item.code}</span>
                    <span className="text-[#929292]">// {item.domain}</span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="display-tall text-2xl text-[#F1F1F1] transition-colors group-hover:text-[#72FF00] sm:text-3xl">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#929292] md:col-span-4">
                    {item.description}
                  </p>

                  <div className="md:col-span-2 md:flex md:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${status.classes}`}
                    >
                      <span aria-hidden="true">{status.symbol}</span>
                      <span>{status.label}</span>
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
