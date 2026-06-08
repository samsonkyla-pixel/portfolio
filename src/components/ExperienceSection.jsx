import './ExperienceSection.css';

export default function ExperienceSection() {
  const experiences = [
    {
      role: 'FREELANCE DESIGNER',
      category: 'UI/UX & Brand Design',
      period: '2026 - PRESENT',
      description: 'Providing freelance design services, building modern web interfaces and user-centered digital solutions.'
    },
    {
      role: 'BSIT GRADUATE',
      category: 'Davao del Norte State College',
      period: '2023 - 2027',
      description: 'Studying Information Technology, specializing in systems design, web development, and database systems.'
    }
  ];

  return (
    <section className="experience-section animate-in delay-1" id="experience">
      <div className="experience-header">
        <h2 className="experience-title">EXPERIENCE</h2>
        <p className="experience-subtitle">
          Bridging academic design principles with active industry practice.
        </p>
      </div>
      <div className="experience-grid">
        {experiences.map((exp, idx) => (
          <div key={idx} className="experience-cell">
            <div className="exp-meta">
              <span className="exp-period">{exp.period}</span>
              <span className="exp-category">{exp.category}</span>
            </div>
            <h3 className="exp-role serif-heading">{exp.role}</h3>
            <p className="exp-desc">{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
