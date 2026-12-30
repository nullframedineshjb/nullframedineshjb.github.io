import { ExternalLink } from 'lucide-react';
import type { CertificateItem } from '../data/portfolio';
import { ActionButton } from './ActionButton';

interface CertificateCardProps {
  certificate: CertificateItem;
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <article className="cert-card">
      <div className="cert-meta-top">
        <span className="tag tag--purple">{certificate.category}</span>
        <span className="cert-date">{certificate.date}</span>
      </div>

      <div>
        <h2 className="cert-title">{certificate.title}</h2>
        <p className="cert-issuer">{certificate.issuer}</p>
      </div>

      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{certificate.summary}</p>

      {certificate.verificationCode && (
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          {certificate.verificationCode}
        </p>
      )}

      <div style={{ marginTop: 'auto', paddingTop: 8 }}>
        <ActionButton
          href={certificate.pdfPath}
          target="_blank"
          rel="noopener noreferrer"
          variant="ghost"
          size="sm"
        >
          <span>View Certificate</span>
          <ExternalLink size={14} className="btn-arrow" aria-hidden="true" />
        </ActionButton>
      </div>
    </article>
  );
}

