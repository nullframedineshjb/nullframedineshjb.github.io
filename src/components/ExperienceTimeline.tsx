import { Code2 } from 'lucide-react';
import type { ExperienceItem } from '../data/portfolio';
import { AnimatedSection } from './AnimatedSection';

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

/**
 * Connected vertical experience timeline with full verified details always visible
 * (no View Details toggle) and a continuous line centered through every milestone marker.
 */
export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="timeline-list">
      {items.map((item, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === items.length - 1;

        return (
          <div key={item.id} className="timeline-item">
            <div className="timeline-rail" aria-hidden="true">
              {!isLast && <span className="timeline-connector" />}
              <div className={`timeline-circle ${isFirst ? 'timeline-circle--latest' : ''}`}>
                <Code2 size={20} />
              </div>
            </div>

            <AnimatedSection direction="aware" delayMs={idx * 70} className="timeline-content-col">
              <article className="timeline-card">
                <div className="timeline-card-meta">
                  <span className="timeline-period">{item.exactDates}</span>
                  <span className="tag tag--purple">{item.category}</span>
                </div>

                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">
                  {item.organization} · {item.modeOrLocation}
                </p>
                <p className="timeline-desc">{item.summary}</p>

                <div className="timeline-details-box">
                  {item.supervisorOrNote && (
                    <p style={{ fontSize: '0.86rem', color: 'var(--accent-purple)' }}>
                      {item.supervisorOrNote}
                    </p>
                  )}

                  <ul className="detail-bullet-list">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="detail-bullet-item">
                        {resp}
                      </li>
                    ))}
                  </ul>

                  <div className="tag-list">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </AnimatedSection>
          </div>
        );
      })}
    </div>
  );
}
