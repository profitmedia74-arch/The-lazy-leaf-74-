import { ArrowDownRight, Clock, MapPin, MessageCircle, Star } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, getKotaOpenStatus } from '../data/business';

export default function Hero() {
  const status = getKotaOpenStatus();
  const waUrl = buildWhatsAppUrl(
    'Hello The Lazy Leaf! I found your website and would love to reserve a table or ask a question.'
  );

  return (
    <section className="hero" id="top" aria-label="Welcome to The Lazy Leaf">
      <img
        src={`${import.meta.env.BASE_URL}images/hero-interior.jpg`}
        alt="Sunlit interior of The Lazy Leaf cafe in Talwandi, Kota with lush hanging plants, sage green velvet booths, and natural wooden tables"
        className="hero-bg"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-spacer" aria-hidden="true" />

      <div className="container">
        <div className="hero-content">
          <span className="hero-eyebrow">
            Talwandi, Kota · Est. {BUSINESS.established} · Pure Vegetarian
          </span>
          <h1 className="hero-title">
            The Lazy <em>Leaf</em>
          </h1>
          <p className="hero-subtitle">{BUSINESS.subtitle}</p>
          <div className="hero-cta-row">
            <a href="#menu" className="btn btn-light" id="hero-menu-btn">
              Explore Menu
              <ArrowDownRight size={17} />
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
              id="hero-whatsapp-btn"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="hero-meta-bar">
        <div className="container hero-meta-inner">
          <div className="hero-meta-item">
            <Clock size={18} />
            <div className="hero-meta-label">
              <strong>{status.label}</strong>
              <span>{BUSINESS.hoursDays}</span>
            </div>
          </div>

          <div className="hero-meta-item">
            <Star size={18} fill="currentColor" />
            <div className="hero-meta-label">
              <strong>4.5 / 5 on Google</strong>
              <span>846 verified reviews · {BUSINESS.priceForTwo}</span>
            </div>
          </div>

          <div className="hero-meta-item">
            <MapPin size={18} />
            <div className="hero-meta-label">
              <strong>Commerce College Road</strong>
              <span>Near Unacademy Institute, Talwandi, Kota</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
