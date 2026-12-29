import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { BUSINESS, GALLERY_ITEMS } from '../data/business';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const current = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section className="section section-parchment" id="gallery">
      <div className="container">
        <div className="section-header centered reveal">
          <span className="eyebrow">Atmosphere &amp; Kitchen</span>
          <h2 className="heading-lg">Inside The Lazy Leaf</h2>
          <p className="lead">
            Sunlit greens by afternoon, glowing courtyard tables by evening, and comfort food
            plated with care all day long.
          </p>
        </div>

        <div className="gallery-grid reveal">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile ${item.span === 'wide' ? 'wide' : ''} ${
                item.span === 'tall' ? 'tall' : ''
              }`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View photo: ${item.title}`}
            >
              <img src={item.src} alt={`${item.title} — ${item.subtitle}`} loading="lazy" />
              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="gallery-insta-cta reveal">
          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            id="gallery-instagram-btn"
          >
            <InstagramIcon size={17} />
            Follow {BUSINESS.instagramHandle} on Instagram
          </a>
        </div>
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox-btn lightbox-close"
            aria-label="Close photo viewer"
            onClick={() => setActiveIndex(null)}
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="lightbox-btn lightbox-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
          >
            <ChevronLeft size={22} />
          </button>

          <div
            className="lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={`${current.title} — ${current.subtitle}`}
              className="lightbox-img"
            />
            <div className="lightbox-text">
              <h3>{current.title}</h3>
              <p>{current.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            className="lightbox-btn lightbox-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((i) => (i + 1) % GALLERY_ITEMS.length);
            }}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
