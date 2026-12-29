import { Leaf, Trees, Accessibility, ShoppingBag, Star } from 'lucide-react';
import { BUSINESS, PLATFORM_RATINGS } from '../data/business';

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: '100% Pure Vegetarian',
    desc: 'All dishes prepared in a dedicated vegetarian kitchen with fresh ingredients.',
  },
  {
    icon: Trees,
    title: 'Indoor & Garden Seating',
    desc: 'Choose sunlit botanical booths indoors or our open-air courtyard under warm lights.',
  },
  {
    icon: Accessibility,
    title: 'Accessible & Family Friendly',
    desc: 'Wheelchair-accessible seating and restroom, welcoming students, couples, and families.',
  },
  {
    icon: ShoppingBag,
    title: 'Dine-In, Takeaway & Delivery',
    desc: 'Visit us in Talwandi or order through Swiggy, Zomato / District, and Magicpin.',
  },
];

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="container">
        <div className="story-grid">
          <div className="story-copy reveal">
            <span className="eyebrow">Our Story</span>
            <h2 className="heading-lg">A calm leafy retreat in the heart of Kota.</h2>
            <p className="lead" style={{ marginTop: '1.25rem' }}>
              Opened in 2023 on Commerce College Road, just steps from Unacademy Institute in
              Talwandi, <strong>{BUSINESS.name}</strong> was designed to slow down the rhythm of a
              busy city. Shades of leaf green, warm wood, and easy conversation shape every table.
            </p>
            <p style={{ color: 'var(--ink-secondary)', maxWidth: '58ch' }}>
              Whether you stop in for a morning cup of freshly pulled cappuccino, a comforting
              Mysore Masala Dosa with family, creamy Penne Alfredo, or smoky Tandoori Paneer Tikka
              with friends under the courtyard lights, our kitchen brings cafe classics and beloved
              Indian flavours together on one pure vegetarian menu.
            </p>

            <div className="story-highlights">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="highlight-item" key={item.title}>
                    <div className="highlight-icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="story-media reveal">
            <div className="story-photo-main">
              <img
                src={`${import.meta.env.BASE_URL}images/garden-seating.jpg`}
                alt="Outdoor garden courtyard seating at The Lazy Leaf illuminated by warm fairy lights at dusk"
                loading="lazy"
              />
            </div>
            <div className="story-photo-secondary">
              <img
                src={`${import.meta.env.BASE_URL}images/coffee-bar.jpg`}
                alt="Iced tiramisu cold coffee and hazelnut cappuccino with latte art at The Lazy Leaf"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="story-rating-strip reveal" aria-label="Ratings across platforms">
          {PLATFORM_RATINGS.map((item) => (
            <a
              key={item.platform}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="platform-stat"
            >
              <span className="platform-score">
                {item.rating}
                <Star size={18} fill="#b57c47" color="#b57c47" />
              </span>
              <span className="platform-name">{item.platform}</span>
              <span className="platform-count">{item.count}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
