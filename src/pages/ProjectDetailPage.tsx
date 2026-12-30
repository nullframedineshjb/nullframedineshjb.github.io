import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { AnimatedSection } from '../components/AnimatedSection';
import { GithubIcon } from '../components/BrandIcons';
import { PageTransition } from '../components/PageTransition';
import { ProjectDiagram } from '../components/ProjectDiagram';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((item) => item.slug === slug);

  if (index === -1) {
    return <NotFoundPage />;
  }

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <PageTransition title={`${project.title} | ${PROFILE.fullName}`}>
      <div className="container page-wrapper">
        <Link to="/#projects" className="detail-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <AnimatedSection direction="up">
          <header className="page-header">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <span className="page-eyebrow">{project.category}</span>
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {project.status}
              </span>
            </div>
            <h1 className="page-title">{project.title}</h1>
            <p className="page-subtitle">{project.shortDescription}</p>
          </header>
        </AnimatedSection>

        <AnimatedSection direction="aware" delayMs={60}>
          <div className="detail-visual-frame">
            <ProjectDiagram type={project.diagramType} />
          </div>
        </AnimatedSection>

        {project.draftNote && (
          <AnimatedSection direction="aware" delayMs={90}>
            <div className="draft-banner" style={{ marginBottom: 24 }}>
              {project.draftNote}
            </div>
          </AnimatedSection>
        )}

        <div className="detail-grid">
          <AnimatedSection direction="left" delayMs={100}>
            <div className="detail-card">
              <h2 className="detail-section-h">Problem Addressed</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {project.problemAddressed}
              </p>

              <h2 className="detail-section-h" style={{ marginTop: 8 }}>
                System Architecture &amp; Approach
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {project.architectureSummary}
              </p>

              <h2 className="detail-section-h" style={{ marginTop: 8 }}>
                Key Features &amp; Verified Outcomes
              </h2>
              <ul className="detail-bullet-list">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="detail-bullet-item">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delayMs={140}>
            <aside className="detail-card">
              <h2 className="detail-section-h">My Contribution</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                {project.contribution}
              </p>

              {project.metrics && (
                <>
                  <h3 className="detail-section-h" style={{ fontSize: '1rem', marginTop: 6 }}>
                    Documented Metrics
                  </h3>
                  <div className="tag-list">
                    {project.metrics.map((metric) => (
                      <span key={metric} className="tag tag--purple">
                        {metric}
                      </span>
                    ))}
                  </div>
                </>
              )}

              <h3 className="detail-section-h" style={{ fontSize: '1rem', marginTop: 6 }}>
                Technologies Used
              </h3>
              <div className="tag-list">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 10 }}>
                {project.githubUrl && (
                  <ActionButton
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    <GithubIcon size={15} />
                    <span>View GitHub Repo</span>
                    <ExternalLink size={13} className="btn-arrow" aria-hidden="true" />
                  </ActionButton>
                )}

                <ActionButton to={`/projects/${nextProject.slug}/`} variant="ghost" size="sm">
                  <span>Next Project</span>
                  <ArrowRight size={14} className="btn-arrow" aria-hidden="true" />
                </ActionButton>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </div>
    </PageTransition>
  );
}

