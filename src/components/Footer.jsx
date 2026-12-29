import { ExternalLink } from 'lucide-react';
import { InstagramIcon } from './Icons';
import LeafMark from './LeafMark';
import { BUSINESS } from '../data/business';

export default function Footer({ onJumpToCategory }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" className="brand-link" style={{ color: '#faf7f2' }}>
              <LeafMark size={34} />
              <span className="brand-text">
                <span className="brand-name">{BUSINESS.name}</span>
                <span className="brand-sub">Talwandi · Kota</span>
              </span>
            </a>
            <p className="footer-brand-desc">
              A pure vegetarian cafe and garden dining space on Commerce College Road, serving
              artisan coffee, global comfort plates, South Indian classics, and warm hospitality
              since {BUSINESS.established}.
            </p>
            <div className="footer-socials">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                <InstagramIcon size={14} />
                Instagram
              </a>
              <a
                href={BUSINESS.swiggyDeliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                Swiggy
                <ExternalLink size={12} />
              </a>
              <a
                href={BUSINESS.districtUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                Zomato / District
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#signatures">House Favourites</a></li>
              <li><a href="#menu">Full Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#reviews">Guest Reviews</a></li>
              <li><a href="#contact">Reserve &amp; Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Menu Sections</h4>
            <ul>
              <li>
                <a href="#menu" onClick={() => onJumpToCategory('coffee-tea')}>
                  Coffee &amp; Tea
                </a>
              </li>
              <li>
                <a href="#menu" onClick={() => onJumpToCategory('cold-drinks')}>
                  Cold Coffee &amp; Shakes
                </a>
              </li>
              <li>
                <a href="#menu" onClick={() => onJumpToCategory('pizza-pasta')}>
                  Pizza, Pasta &amp; Breads
                </a>
              </li>
              <li>
                <a href="#menu" onClick={() => onJumpToCategory('starters-tandoor')}>
                  Starters &amp; Tandoor
                </a>
              </li>
              <li>
                <a href="#menu" onClick={() => onJumpToCategory('south-indian')}>
                  South Indian &amp; Uttapam
                </a>
              </li>
              <li>
                <a href="#menu" onClick={() => onJumpToCategory('chinese-bowls')}>
                  Indo-Chinese &amp; Salads
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit Us</h4>
            <ul>
              <li>{BUSINESS.addressLine1}</li>
              <li>{BUSINESS.addressLine2}</li>
              <li>{BUSINESS.cityLine}</li>
              <li style={{ marginTop: '0.9rem' }}>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </li>
              <li>{BUSINESS.hoursShort} (Daily)</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {BUSINESS.name}, Kota. All rights reserved.
          </span>
          <span>
            100% Pure Vegetarian · FSSAI Lic. No. {BUSINESS.fssai}
          </span>
        </div>
      </div>
    </footer>
  );
}
