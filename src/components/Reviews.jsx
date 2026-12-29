import { useState } from 'react';
import { Star, ExternalLink } from 'lucide-react';
import {
  BUSINESS,
  DISTRICT_SUBSCORES,
  RATING_BREAKDOWN,
  REVIEWS,
} from '../data/business';

const TOTAL_BREAKDOWN = RATING_BREAKDOWN.reduce((sum, r) => sum + r.count, 0);

const FILTERS = [
  { id: 'all', label: 'All Reviews' },
  { id: 'google', label: 'Google' },
  { id: 'district', label: 'Zomato / District' },
];

export default function Reviews() {
  const [filter, setFilter] = useState('all');

  const visibleReviews = REVIEWS.filter((r) => {
    if (filter === 'google') return r.source.toLowerCase().includes('google');
    if (filter === 'district') return r.source.toLowerCase().includes('district');
    return true;
  });

  return (
    <section className="section section-forest" id="reviews">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Guest Impressions</span>
          <h2 className="heading-lg">Words from real Kota diners</h2>
          <p className="lead">
            Authentic, unedited reviews published on Google and Zomato / District — including
            favourites guests love and honest feedback that helps us improve.
          </p>
        </div>

        <div className="reviews-layout">
          <aside className="rating-summary-card reveal" aria-label="Overall rating breakdown">
            <div className="big-rating">
              <strong>4.5</strong>
              <span>/ 5.0</span>
            </div>
            <div className="stars-row" aria-label="4.5 out of 5 stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  size={17}
                  fill={n <= 4 ? '#e2b165' : 'none'}
                  color="#e2b165"
                />
              ))}
            </div>
            <p className="rating-meta">
              Based on 846 Google reviews (breakdown from {TOTAL_BREAKDOWN} rated entries)
            </p>

            <div className="breakdown-list">
              {RATING_BREAKDOWN.map((row) => {
                const pct = Math.round((row.count / TOTAL_BREAKDOWN) * 100);
                return (
                  <div className="breakdown-row" key={row.stars}>
                    <span>{row.stars} ★</span>
                    <div className="breakdown-track" aria-hidden="true">
                      <div className="breakdown-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span style={{ textAlign: 'right' }}>{row.count}</span>
                  </div>
                );
              })}
            </div>

            <div className="subscore-grid" aria-label="Zomato District category ratings">
              {DISTRICT_SUBSCORES.map((sub) => (
                <div className="subscore-item" key={sub.label}>
                  <strong>{sub.score}</strong>
                  <span>{sub.label}</span>
                </div>
              ))}
            </div>

            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              Read more on Google
              <ExternalLink size={13} />
            </a>
          </aside>

          <div className="reveal">
            <div className="review-filter-bar" role="tablist" aria-label="Filter reviews by platform">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  className={`review-filter-btn ${filter === f.id ? 'active' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="reviews-grid">
              {visibleReviews.map((review) => (
                <article className="review-card" key={review.id}>
                  <div>
                    <div
                      className="stars-row"
                      style={{ marginTop: 0, marginBottom: '0.85rem' }}
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          fill={n <= review.rating ? '#e2b165' : 'none'}
                          color="#e2b165"
                        />
                      ))}
                    </div>
                    <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                  </div>

                  <div className="review-footer">
                    <div>
                      <div className="review-author">{review.author}</div>
                      <div className="review-source">{review.detail}</div>
                    </div>
                    <span className="review-source">{review.source}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
