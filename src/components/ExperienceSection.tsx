import type { ExperienceItem } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// Education &amp; Experience</span>
          <h2 className="section-title">Training, team builds &amp; engineering journey</h2>
          <p className="section-subtitle">
            Formal software engineering training at Moringa School alongside collaborative team builds and independent backend projects.
          </p>
        </div>

        <div className="timeline">
          {items.map((item) => (
            <article key={item.id} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />

              <div className="exp-header">
                <div>
                  <h3 className="exp-role">
                    {item.role} ·{' '}
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="exp-company"
                      >
                        {item.company} <ArrowUpRightIcon style={{ verticalAlign: 'middle' }} />
                      </a>
                    ) : (
                      <span className="exp-company">{item.company}</span>
                    )}
                  </h3>
                </div>

                <span className="exp-period">
                  {item.type} · {item.period} · {item.location}
                </span>
              </div>

              <p className="exp-summary">{item.summary}</p>

              <ul className="exp-highlights">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <div className="tag-list" style={{ marginBottom: 0 }}>
                {item.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
