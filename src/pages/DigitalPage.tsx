import { useMemo, useState } from 'react';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';

const DIGITAL_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Unreal & Environments',
  '3D, Sculpting & CAD',
  'Interactive & Dev',
  'Art Direction & Media',
];

export function DigitalPage() {
  const [selected, setSelected] = useState<'All' | ProjectCategory>('All');

  const digitalProjects = useMemo(
    () => PROJECTS.filter((p) => p.pillars.includes('digital')),
    []
  );

  const visibleProjects = useMemo(() => {
    if (selected === 'All') return digitalProjects;
    return digitalProjects.filter((p) => p.category === selected);
  }, [digitalProjects, selected]);

  return (
    <div className="container">
      <header className="page-header">
        <div className="section-kicker">3D · Unreal Engine · Creative Tech · Dev</div>
        <h1 className="page-title">Digital</h1>
        <p className="page-lead">
          Real-time Unreal Engine environments, VR sequences, procedural 3D pipelines, hard-surface
          CAD in Plasticity, ZBrush sculpting, and interactive game &amp; app prototypes—consolidated
          from ArtStation and studio productions.
        </p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="Filter Digital projects">
        {DIGITAL_CATEGORIES.map((cat) => {
          const count =
            cat === 'All'
              ? digitalProjects.length
              : digitalProjects.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected === cat}
              className={`filter-pill${selected === cat ? ' active' : ''}`}
              onClick={() => setSelected(cat)}
            >
              <span>{cat}</span>
              <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
