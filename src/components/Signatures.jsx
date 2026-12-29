import { ArrowRight } from 'lucide-react';
import { SIGNATURES } from '../data/business';

export default function Signatures({ onJumpToCategory }) {
  return (
    <section className="section section-parchment" id="signatures">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">House Favourites</span>
          <h2 className="heading-lg">Plates &amp; pours guests return for</h2>
          <p className="lead">
            From our hand-tossed pizzas and espresso bar to crisp South Indian dosas and smoky
            tandoor skewers — prepared fresh to order every day.
          </p>
        </div>

        <div className="signatures-grid">
          {SIGNATURES.map((item) => (
            <article className="sig-card reveal" key={item.id}>
              <div className="sig-image-wrap">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <div className="sig-body">
                <div className="sig-top">
                  <span className="sig-category">{item.category}</span>
                  <span className="sig-price">
                    {item.priceLabel ?? `₹${item.price}`}
                  </span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <a
                  href="#menu"
                  className="sig-link"
                  onClick={() => onJumpToCategory(item.categoryKey)}
                >
                  View in menu
                  <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
