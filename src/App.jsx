import { useEffect, useState } from 'react';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Signatures from './components/Signatures';
import MenuSection from './components/MenuSection';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BUSINESS, buildWhatsAppUrl } from './data/business';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    const revealVisibleOrPassed = () => {
      const triggerY = window.innerHeight + 60;
      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < triggerY) {
            el.classList.add('is-visible');
          }
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    revealVisibleOrPassed();
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleOrPassed);
    };
  }, []);

  const floatingWaUrl = buildWhatsAppUrl(
    'Hi The Lazy Leaf! I would like to reserve a table or enquire about your menu.'
  );

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Signatures onJumpToCategory={setActiveCategory} />
        <MenuSection
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer onJumpToCategory={setActiveCategory} />

      {/* Desktop Floating WhatsApp CTA */}
      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-wa"
        aria-label="Chat with The Lazy Leaf on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <MessageCircle size={18} />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <nav className="mobile-action-bar" aria-label="Quick contact actions">
        <a href={BUSINESS.phoneHref} className="mobile-action-btn" id="mobile-call-btn">
          <Phone size={18} />
          <span>Call</span>
        </a>
        <a
          href={floatingWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-action-btn primary"
          id="mobile-wa-btn"
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </a>
        <a
          href={BUSINESS.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-action-btn"
          id="mobile-directions-btn"
        >
          <MapPin size={18} />
          <span>Directions</span>
        </a>
      </nav>
    </>
  );
}
