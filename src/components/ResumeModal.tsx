import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#020c1b]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[88vh] flex flex-col rounded-xl bg-[#112240] border border-[#233554] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#233554]">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-semibold text-[#ccd6f6]">
              {PROFILE.name} — Resume
            </h3>
            <p className="text-xs text-[#8892b0]">{PROFILE.email}</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePath}
              download="Ananya_Chaudhary_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#64ffda] text-[#0a192f] text-xs font-semibold hover:bg-[#64ffda]/90 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#233554] text-xs text-[#ccd6f6] hover:border-[#64ffda]/60 hover:text-[#64ffda] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              New tab
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-md text-[#a8b2d1] hover:text-[#64ffda] hover:bg-[#0a192f] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#0a192f]">
          <iframe
            src={PROFILE.resumePath}
            title="Ananya Chaudhary Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
