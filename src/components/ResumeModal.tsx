import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { startSmoothScroll, stopSmoothScroll } from '../utils/smoothScroll';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * In-page PDF resume preview modal that lets visitors view the resume first
 * and explicitly prompts them to download a copy if needed.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stopSmoothScroll();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      startSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="resume-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div className="resume-modal-heading">
            <FileText size={18} color="var(--accent-purple)" aria-hidden="true" />
            <div>
              <h2 id="resume-modal-title" className="resume-modal-title">
                {PROFILE.fullName} — Resume
              </h2>
              <p className="resume-modal-sub">Previewing {PROFILE.resumeFilename}</p>
            </div>
          </div>

          <div className="resume-modal-top-actions">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn--ghost ui-btn--sm"
            >
              <span>Open Tab</span>
              <ExternalLink size={14} className="btn-arrow" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="resume-modal-close"
              aria-label="Close resume preview"
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="resume-modal-body">
          <iframe
            title={`${PROFILE.fullName} Resume PDF`}
            src={`${PROFILE.resumeUrl}#toolbar=1&navpanes=0`}
            className="resume-modal-iframe"
          />
        </div>

        <div className="resume-modal-footer">
          <p className="resume-modal-prompt">
            Would you like to save a copy of this resume to your device?
          </p>

          <div className="resume-modal-footer-actions">
            <button type="button" onClick={onClose} className="ui-btn ui-btn--ghost ui-btn--sm">
              Close
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="ui-btn ui-btn--primary ui-btn--sm"
            >
              <Download size={15} className="btn-icon-down" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

