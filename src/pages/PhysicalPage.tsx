import { Link } from 'react-router-dom';
import { ArrowRight, Images } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';

export function PhysicalPage() {
  const physicalProjects = PROJECTS.filter((p) => p.pillars.includes('physical'));
  const [heroProject, ...restProjects] = physicalProjects;

  return (
    <div className="container">
      <header className="page-header">
        <div className="section-kicker">Installations · Animatronics · Sculpture · Hardware</div>
        <h1 className="page-title">Physical</h1>
        <p className="page-lead">
          Museum-scale physical installations, custom AI-driven animatronic robotics, cast &amp;
          3D-printed sculpture fabrication, sculptural media furniture, and hands-on spatial
          hardware—spanning Mercer Labs NYC, DarlinX, Roy Nachum special projects, and one of the
          very first Google Cardboard VR apps listed in the App Store.
        </p>
      </header>

      <div style={{ paddingTop: '2.25rem' }}>
        {heroProject && (
          <Link to={`/project/${heroProject.slug}`} className="physical-hero-card">
            <div className="physical-hero-media">
              {heroProject.cover && (
                <img src={heroProject.cover} alt={heroProject.title} />
              )}
            </div>
            <div className="physical-hero-content">
              <span className="project-card-collection">
                Featured Installation · {heroProject.collection}
              </span>
              <h2 className="section-title">{heroProject.title}</h2>
              <p className="page-lead" style={{ fontSize: '0.98rem' }}>
                {heroProject.description}
              </p>
              <div className="tool-chips" style={{ marginTop: 0, paddingTop: '0.25rem' }}>
                {heroProject.tools.map((tool) => (
                  <span key={tool} className="tool-chip">
                    {tool}
                  </span>
                ))}
              </div>
              <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span className="btn-primary">
                  View {heroProject.images.length} Photos <ArrowRight size={15} />
                </span>
                <span className="media-badge">
                  <Images size={13} /> Full Gallery
                </span>
              </div>
            </div>
          </Link>
        )}

        <div className="projects-grid two-col">
          {restProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
