import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const detailsPath = `/projects/${project.slug}/`;

  return (
    <article className="project-card">
      <Link to={detailsPath} className="project-card-preview" aria-label={`Inspect ${project.title}`}>
        <ProjectDiagram type={project.diagramType} />
      </Link>

      <div className="project-card-body">
        <div className="project-status-row">
          <span className="project-category">{project.category}</span>
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <Link to={detailsPath}>
          <h3 className="project-card-title">{project.title}</h3>
        </Link>

        <p className="project-card-desc">{project.shortDescription}</p>

        <div className="tag-list">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <Link to={detailsPath} className="ui-btn ui-btn--ghost ui-btn--sm">
            <span>View Details</span>
            <ArrowRight size={14} className="btn-arrow" aria-hidden="true" />
          </Link>

          <div style={{ display: 'flex', gap: 8 }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-action-btn"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
              >
                <GithubIcon size={17} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-action-btn"
                aria-label={`${project.title} Live Demo`}
                title="Live Demo"
              >
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

