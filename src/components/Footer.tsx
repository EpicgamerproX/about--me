import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080808] py-10">
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-[#333333] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#72FF00]">
              // {PROFILE.handle}
            </p>
            <p className="display-tall mt-2 text-4xl text-[#F1F1F1] sm:text-5xl">
              {PROFILE.fullName}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#929292]">
              {PROFILE.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="transition-colors hover:text-[#72FF00]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-2 border border-[#333333] bg-[#111111] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F1F1F1] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292] sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED, BUILT &amp; SHIPPED INDEPENDENTLY // V2.0</p>
        </div>
      </div>
    </footer>
  );
}
