import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Play } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Lightbox, type LightboxSlide } from '../components/Lightbox';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  const slides: LightboxSlide[] = useMemo(() => {
    if (!project) return [];
    return project.images.map((src, i) => ({
      src,
      title: project.captions?.[i] || `${project.title} — Frame ${i + 1}`,
      subtitle: project.collection,
    }));
  }, [project]);

  if (!project) {
    return (
      <div className="container project-detail">
        <Link to="/digital" className="back-link">
          <ArrowLeft size={15} /> Back to Portfolio
        </Link>
        <h1 className="page-title">Project Not Found</h1>
        <p className="page-lead">That project link doesn&apos;t exist yet. Browse all Digital or Physical works.</p>
      </div>
    );
  }

  const primaryPillar = project.pillars.includes('physical') && !project.pillars.includes('digital')
    ? 'physical'
    : 'digital';
  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <article className="container project-detail">
      <Link to={`/${primaryPillar}`} className="back-link">
        <ArrowLeft size={15} /> Back to {primaryPillar === 'physical' ? 'Physical' : 'Digital'}
      </Link>

      <header className="detail-header">
        <div>
          <div className="section-kicker">
            {project.collection} · {project.category}
          </div>
          <h1 className="detail-title">{project.title}</h1>
          <p className="detail-subtitle">{project.subtitle}</p>
        </div>

        <div>
          <p className="detail-description">{project.description}</p>
          <div className="tool-chips" style={{ marginTop: 0, paddingTop: 0, marginBottom: '1.25rem' }}>
            {project.tools.map((tool) => (
              <span key={tool} className="tool-chip">
                {tool}
              </span>
            ))}
          </div>
          {project.artstationUrl && (
            <a
              href={project.artstationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="external-btn"
            >
              View on ArtStation <ExternalLink size={14} />
            </a>
          )}
        </div>
      </header>

      {project.localVideos && project.localVideos.length > 0 && (
        <section className="video-stack" aria-label="Project Video Clips">
          {project.localVideos.map((videoSrc) => (
            <div key={videoSrc} className="local-video-frame">
              <video src={videoSrc} controls playsInline loop preload="metadata" />
            </div>
          ))}
        </section>
      )}

      {project.videos.length > 0 && (
        <section className="video-stack" aria-label="Project Videos">
          {project.videos.map((videoUrl, idx) => (
            <div key={videoUrl} className="video-frame">
              <iframe
                src={videoUrl}
                title={`${project.title} Video ${idx + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ))}
        </section>
      )}

      {project.externalVideoNote && project.artstationUrl && (
        <div className="archive-callout" style={{ marginBottom: '2.5rem' }}>
          <p>
            <Play size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
            {project.externalVideoNote}
          </p>
          <a
            href={project.artstationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Watch Clip on ArtStation <ExternalLink size={14} />
          </a>
        </div>
      )}

      {project.images.length > 0 && (
        <section
          className={`detail-gallery${project.images.length === 1 ? ' single' : ''}`}
          aria-label="Project Gallery"
        >
          {project.images.map((src, idx) => (
            <button
              key={src}
              type="button"
              className="detail-image-btn"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${project.title} image ${idx + 1}`}
            >
              <img src={src} alt={project.captions?.[idx] || `${project.title} ${idx + 1}`} loading="lazy" />
              {project.captions?.[idx] && (
                <div className="detail-caption">{project.captions[idx]}</div>
              )}
            </button>
          ))}
        </section>
      )}

      <nav className="detail-nav" aria-label="Adjacent Projects">
        <Link to={`/project/${prevProject.slug}`} className="btn-secondary">
          <ArrowLeft size={15} /> {prevProject.title}
        </Link>
        <Link to={`/project/${nextProject.slug}`} className="btn-secondary">
          {nextProject.title} <ArrowRight size={15} />
        </Link>
      </nav>

      {lightboxIndex !== null && (
        <Lightbox
          slides={slides}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </article>
  );
}
