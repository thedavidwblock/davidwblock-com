import { Link } from 'react-router-dom';
import { Images, Play } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const totalVideos = project.videos.length + (project.localVideos?.length || 0);

  return (
    <Link to={`/project/${project.slug}`} className="project-card">
      <div className="project-card-media">
        {project.cover ? (
          <img src={project.cover} alt={project.title} loading="lazy" />
        ) : project.localVideos && project.localVideos.length > 0 ? (
          <video
            src={project.localVideos[0]}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={project.title}
          />
        ) : null}
        <div className="project-card-badges">
          {project.images.length > 0 && (
            <span className="media-badge">
              <Images size={12} /> {project.images.length}
            </span>
          )}
          {(totalVideos > 0 || project.externalVideoNote) && (
            <span className="media-badge video">
              <Play size={12} /> {totalVideos > 0 ? `${totalVideos} VID` : 'CLIP'}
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
