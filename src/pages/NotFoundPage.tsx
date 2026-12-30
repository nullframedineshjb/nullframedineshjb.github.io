import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { PageTransition } from '../components/PageTransition';
import { PROFILE } from '../data/portfolio';

export function NotFoundPage() {
  return (
    <PageTransition title={`Page Not Found | ${PROFILE.fullName}`}>
      <div className="container page-wrapper">
        <div
          className="detail-card"
          style={{
            maxWidth: 600,
            marginInline: 'auto',
            textAlign: 'center',
            alignItems: 'center',
            padding: '48px 28px',
          }}
        >
          <span className="page-eyebrow">Error 404</span>
          <h1 className="page-title">Page Not Found</h1>
          <p className="page-subtitle">
            The requested route does not exist on this portfolio. Navigate back to the homepage or
            explore projects directly.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', paddingTop: 10 }}>
            <ActionButton to="/" variant="primary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </ActionButton>
            <ActionButton to="/#projects" variant="ghost">
              <span>Browse Projects</span>
              <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
            </ActionButton>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
