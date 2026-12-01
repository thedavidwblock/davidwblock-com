import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PHOTO_CATEGORIES, PHOTOS, type PhotoCategory } from '../data/photos';
import { PROFILE } from '../data/profile';
import { Lightbox, type LightboxSlide } from '../components/Lightbox';

export function PhotoPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');
  const initialCategory: 'All' | PhotoCategory = PHOTO_CATEGORIES.includes(
    initialParam as PhotoCategory
  )
    ? (initialParam as PhotoCategory)
    : 'All';

  const [selected, setSelected] = useState<'All' | PhotoCategory>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (selected === 'All') return PHOTOS;
    return PHOTOS.filter((p) => p.category === selected);
  }, [selected]);

  const slides: LightboxSlide[] = useMemo(
    () =>
      visiblePhotos.map((p) => ({
        src: p.src,
        title: p.title,
        subtitle: `${p.category} · ${p.subtitle}`,
      })),
    [visiblePhotos]
  );

  const handleSelect = (cat: 'All' | PhotoCategory) => {
    setSelected(cat);
    setLightboxIndex(null);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="container">
      <header className="page-header">
        <div className="section-kicker">Live Music · Combat Sports · Stage · Editorial</div>
        <h1 className="page-title">Photo</h1>
        <p className="page-lead">{PROFILE.photographyNote}</p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="Filter photography">
        <button
          type="button"
          role="tab"
          aria-selected={selected === 'All'}
          className={`filter-pill${selected === 'All' ? ' active' : ''}`}
          onClick={() => handleSelect('All')}
        >
          <span>All</span>
          <span className="filter-count">{PHOTOS.length}</span>
        </button>

        {PHOTO_CATEGORIES.map((cat) => {
          const count = PHOTOS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selected === cat}
              className={`filter-pill${selected === cat ? ' active' : ''}`}
              onClick={() => handleSelect(cat)}
            >
              <span>{cat}</span>
              <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="archive-callout">
        <p>
          <strong>Archival Press Note:</strong> Frames watermarked <em>88MilesWest.com</em> come
          from David&apos;s founding editorial photography outlet covering national arena tours,
          festivals, combat sports, and Las Vegas press lines. Click any photograph for full-screen
          lightbox viewing (arrow keys supported).
        </p>
      </div>

      <div className="photo-masonry">
        {visiblePhotos.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            className="photo-tile"
            onClick={() => setLightboxIndex(idx)}
            aria-label={`View ${photo.title}`}
          >
            <img src={photo.src} alt={`${photo.title} — ${photo.subtitle}`} loading="lazy" />
            <div className="photo-tile-caption">
              <div className="photo-tile-cat">{photo.category}</div>
              <div className="photo-tile-title">{photo.title}</div>
              <div className="photo-tile-sub">{photo.subtitle}</div>
            </div>
          </button>
        ))}
      </div>

      <section className="section-block" style={{ borderTop: '1px solid var(--border)', borderBottom: 0 }}>
        <div className="section-header">
          <div>
            <div className="section-kicker">88MilesWest Archive · 26,000+ Frames</div>
            <h2 className="section-title">Selected Artists &amp; Events Photographed</h2>
          </div>
          <span className="media-badge">{PROFILE.notableArtistsPhotographed.length}+ Named Acts · 200+ Live Shows</span>
        </div>
        <div className="roster-wall">
          {PROFILE.notableArtistsPhotographed.map((artist) => (
            <span key={artist} className="roster-item">
              {artist}
            </span>
          ))}
          <span className="roster-item roster-more">+ 100s More Touring Acts</span>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          slides={slides}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </div>
  );
}
