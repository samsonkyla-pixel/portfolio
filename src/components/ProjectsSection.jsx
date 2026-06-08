import './ProjectsSection.css';

const projects = [
  {
    name: 'KIIRO NEKO',
    tagline: 'Brand Identity & Character Design for Shogun Cat',
    year: '2025',
    category: 'Brand Identity',
    link: '#',
    artwork: (
      <img
        src="/Untitled design (1).jpg"
        alt="Kiiro Neko – Shogun Cat Brand Identity"
        className="project-artwork-img"
      />
    ),
  },
  {
    name: 'CATNIP COFFEE CO.',
    tagline: 'Packaging & Visual Identity for a Café Brand',
    year: '2025',
    category: 'Packaging Design',
    link: '#',
    artwork: (
      <img
        src="/Untitled design.jpg"
        alt="Catnip Coffee Co. – Café Brand Identity"
        className="project-artwork-img"
      />
    ),
  },
];

export default function ProjectsSection() {
  return (
    <section className="portfolio-section animate-in delay-3" id="portfolio">
      <div className="portfolio-header">
        <h2 className="portfolio-title serif-heading">PORTFOLIO</h2>
        <p className="portfolio-subtitle">
          Explore my recent web design creations and discover how we can transform your vision into reality.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <div className="project-artwork-container">
              {project.artwork}
            </div>
            <div className="project-meta-row">
              <div className="project-title-group">
                <h3 className="project-name serif-heading">{project.name}</h3>
                <p className="project-tagline">{project.tagline}</p>
              </div>
              <div className="project-details-group">
                <span className="project-year">{project.year}</span>
                <span className="project-category-badge">{project.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
