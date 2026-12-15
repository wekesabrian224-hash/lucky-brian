import type { SkillCategory } from '../types/portfolio';

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export function SkillsSection({ categories }: SkillsSectionProps) {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// Tech Matrix</span>
          <h2 className="section-title">Full-stack toolkit &amp; core competencies</h2>
          <p className="section-subtitle">
            Technologies I build with across client interfaces, REST APIs, relational data modeling, and cloud deployment.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((category) => (
            <div key={category.id} className="skill-card">
              <h3 className="skill-card-title">{category.title}</h3>
              <p className="skill-card-subtitle">{category.subtitle}</p>

              <div className="skill-items">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`skill-item ${skill.primary ? 'primary' : ''}`}
                  >
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-context">{skill.context}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
