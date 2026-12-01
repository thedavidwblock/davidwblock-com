import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  title?: string;
  subtitle?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  index: number;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({ slides, index, onClose, onChange }: LightboxProps) {
  const current = slides[index];
  const hasMany = slides.length > 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMany && e.key === 'ArrowLeft') {
        onChange((index - 1 + slides.length) % slides.length);
      }
      if (hasMany && e.key === 'ArrowRight') {
        onChange((index + 1) % slides.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [index, slides.length, hasMany, onClose, onChange]);

  if (!current) return null;

  return createPortal(
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.title || 'Image viewer'}
      onClick={onClose}
    >
      <div className="lightbox-toolbar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox-counter">
          {index + 1} / {slides.length}
        </span>
        <button type="button" className="lightbox-icon-btn" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
      </div>

      <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
        {hasMany && (
          <button
            type="button"
            className="lightbox-icon-btn lightbox-nav prev"
            onClick={() => onChange((index - 1 + slides.length) % slides.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <img src={current.src} alt={current.title || 'Portfolio artwork'} className="lightbox-img" />

        {hasMany && (
          <button
            type="button"
            className="lightbox-icon-btn lightbox-nav next"
            onClick={() => onChange((index + 1) % slides.length)}
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {(current.title || current.subtitle) && (
        <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
          {current.title && <div className="lightbox-caption-title">{current.title}</div>}
          {current.subtitle && <div className="lightbox-caption-sub">{current.subtitle}</div>}
        </div>
      )}
    </div>,
    document.body
  );
}
