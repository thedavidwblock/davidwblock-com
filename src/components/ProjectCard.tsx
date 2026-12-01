import { Link } from 'react-router-dom';
import { Images, Play } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link to={`/project/${project.slug}`} className="project-card">
      <div className="project-card-media">
        {project.cover && (
          <img src={project.cover} alt={project.title} loading="lazy" />
        )}
        <div className="project-card-badges">
          {project.images.length > 0 && (
            <span className="media-badge">
              <Images size={12} /> {project.images.length}
            </span>
          )}
          {(project.videos.length > 0 || project.externalVideoNote) && (
            <span className="media-badge video">
              <Play size={12} /> {project.videos.length > 0 ? `${project.videos.length} VID` : 'CLIP'}
            </span>
          )}
        </div>
      </div>

      <div className="project-card-body">
        <span className="project-card-collection">{project.collection}</span>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-sub">{project.subtitle}</p>
        <div className="tool-chips">
          {project.tools.slice(0, 3).map((tool) => (
            <span key={tool} className="tool-chip">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
