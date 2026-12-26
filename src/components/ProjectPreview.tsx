import { useEffect, useState } from 'react';
import { ExternalLink, Eye, Image as ImageIcon, Loader2, ShieldAlert } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectPreviewProps {
  project: Project;
  priority?: boolean;
  allowInteractiveToggle?: boolean;
  aspectClass?: string;
}

export function ProjectPreview({
  project,
  priority = false,
  allowInteractiveToggle = false,
  aspectClass = 'aspect-[16/10]',
}: ProjectPreviewProps) {
  const [mode, setMode] = useState<'screenshot' | 'live'>('screenshot');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  useEffect(() => {
    setMode('screenshot');
    setIframeLoaded(false);
    setIframeError(false);
  }, [project.id]);

  // Safety timeout: if iframe fails silently (blocked by host/network), fall back cleanly
  useEffect(() => {
    if (mode !== 'live' || iframeLoaded) return;
    const timer = window.setTimeout(() => {
      if (!iframeLoaded) {
        setIframeError(true);
        setMode('screenshot');
      }
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [mode, iframeLoaded]);

  const handleToggleLive = () => {
    if (!project.iframeAllowed) return;
    if (mode === 'live') {
      setMode('screenshot');
      setIframeLoaded(false);
    } else {
      setIframeError(false);
      setIframeLoaded(false);
      setMode('live');
    }
  };

  return (
    <div className="flex flex-col border border-[#333333] bg-[#080808]">
      {/* Browser/Archive Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#333333] bg-[#111111] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
        <div className="flex min-w-0 items-center gap-2 text-[#929292]">
          <span
            className={`h-1.5 w-1.5 shrink-0 ${
              mode === 'live' && iframeLoaded ? 'bg-[#72FF00]' : 'bg-[#F1F1F1]/60'
            }`}
            aria-hidden="true"
          />
          <span className="truncate text-[#F1F1F1]">{project.displayUrl}</span>
        </div>

        <div className="flex items-center gap-2">
          {allowInteractiveToggle && project.iframeAllowed && (
            <button
              type="button"
              onClick={handleToggleLive}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] transition-colors ${
                mode === 'live'
                  ? 'border-[#72FF00] bg-[#72FF00] font-semibold text-[#080808]'
                  : 'border-[#333333] bg-[#080808] text-[#F1F1F1] hover:border-[#72FF00] hover:text-[#72FF00]'
              }`}
            >
              {mode === 'live' ? (
                <>
                  <ImageIcon className="h-3 w-3" />
                  <span>STATIC CAPTURE</span>
                </>
              ) : (
                <>
                  <Eye className="h-3 w-3" />
                  <span>LOAD LIVE PREVIEW</span>
                </>
              )}
            </button>
          )}

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} in a new tab`}
            className="inline-flex items-center gap-1 border border-[#333333] bg-[#080808] px-2 py-1 text-[#929292] transition-colors hover:border-[#72FF00] hover:text-[#72FF00]"
          >
            <span className="hidden sm:inline">OPEN</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Preview Viewport */}
      <div className={`relative ${aspectClass} w-full overflow-hidden bg-[#080808]`}>
        {mode === 'live' && project.iframeAllowed ? (
          <>
            {!iframeLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#080808] p-6 text-center font-mono text-xs text-[#929292]">
                <Loader2 className="h-6 w-6 animate-spin text-[#72FF00]" />
                <p className="uppercase tracking-[0.18em]">INITIALIZING LIVE SANDBOX…</p>
                <p className="max-w-sm text-[11px]">{project.displayUrl}</p>
              </div>
            )}
            <iframe
              src={project.url}
              title={`Live embedded preview of ${project.title}`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setIframeLoaded(true)}
              onError={() => {
                setIframeError(true);
                setMode('screenshot');
              }}
              className="h-full w-full border-0 bg-white"
            />
          </>
        ) : (
          <>
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={1200}
              height={750}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            {iframeError && (
              <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 border border-[#72FF00] bg-[#080808]/95 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#72FF00]">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                <span>Embedded preview timed out — showing verified screenshot fallback.</span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Host Embed Status Bar (shown in case study or when frame blocked) */}
      {(allowInteractiveToggle || !project.iframeAllowed) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#333333] bg-[#0c0c0c] px-3 py-2 font-mono text-[10px] text-[#929292]">
          <span className="flex items-center gap-1.5">
            {!project.iframeAllowed ? (
              <ShieldAlert className="h-3 w-3 shrink-0 text-[#72FF00]" />
            ) : (
              <span className="h-1.5 w-1.5 shrink-0 bg-[#72FF00]" aria-hidden="true" />
            )}
            <span>{project.iframeNote}</span>
          </span>
        </div>
      )}
    </div>
  );
}
