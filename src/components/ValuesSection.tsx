import type { ValuesData } from '../types/portfolio';

interface ValuesSectionProps {
  values: ValuesData;
}

export function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <section id="values" className="section values-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Strengths &amp; Values</span>
          <h2 className="section-title">{values.title}</h2>
          <p className="section-subtitle">{values.subtitle}</p>
        </div>

        <div className="values-layout">
          <aside className="story-card">
            <h3 className="story-title">{values.storyTitle}</h3>
            <div className="story-body">
              {values.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </aside>

          <div className="values-grid">
            {values.items.map((item) => (
              <article key={item.id} className="value-card">
                <span className="value-tag">{item.tag}</span>
                <h3 className="value-title">{item.title}</h3>
                <p className="value-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
