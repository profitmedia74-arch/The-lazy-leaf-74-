import { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import LeafMark from './LeafMark';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

const NAV_ITEMS = [
  { href: '#story', label: 'Our Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Visit' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const waHref = buildWhatsAppUrl('Hi The Lazy Leaf! I would like to enquire about a table / menu.');

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="site-header">
        <div className="container navbar-inner">
          <a href="#top" className="brand-link" aria-label="The Lazy Leaf home">
            <LeafMark size={36} />
            <span className="brand-text">
              <span className="brand-name">{BUSINESS.name}</span>
              <span className="brand-sub">Talwandi · Kota</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={BUSINESS.phoneHref}
              className={`btn btn-sm ${scrolled ? 'btn-outline' : 'btn-outline-light'}`}
              id="nav-call-btn"
            >
              <Phone size={14} />
              Call
            </a>
            <a
              href="#contact"
              className={`btn btn-sm ${scrolled ? 'btn-primary' : 'btn-light'}`}
              id="nav-reserve-btn"
            >
              Reserve a Table
            </a>
          </div>

          <button
            type="button"
            className="mobile-toggle"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            id="mobile-menu-toggle"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer-top">
          <a
            href="#top"
            className="brand-link"
            onClick={() => setDrawerOpen(false)}
          >
            <LeafMark size={34} />
            <span className="brand-text">
              <span className="brand-name">{BUSINESS.name}</span>
              <span className="brand-sub">Talwandi · Kota</span>
            </span>
          </a>
          <button
            type="button"
            className="mobile-toggle"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            style={{ color: '#faf7f2', borderColor: 'rgba(250,247,242,0.35)' }}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Mobile links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer-link"
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
          <a href={BUSINESS.phoneHref} className="btn btn-outline-light">
            <Phone size={18} />
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
