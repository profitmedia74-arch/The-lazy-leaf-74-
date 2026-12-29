import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  ExternalLink,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  buildWhatsAppUrl,
} from '../data/business';

export default function MenuSection({ activeCategory, setActiveCategory }) {
  const [query, setQuery] = useState('');
  const [tray, setTray] = useState({});

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matching = MENU_ITEMS.filter((item) => {
      const catMatch =
        activeCategory === 'all' || item.category === activeCategory;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    const grouped = new Map();
    matching.forEach((item) => {
      if (!grouped.has(item.group)) grouped.set(item.group, []);
      grouped.get(item.group).push(item);
    });
    return Array.from(grouped.entries());
  }, [activeCategory, query]);

  const updateQty = (id, delta) => {
    setTray((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const trayEntries = useMemo(() => {
    return Object.entries(tray)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { ...item, qty } : null;
      })
      .filter(Boolean);
  }, [tray]);

  const trayCount = trayEntries.reduce((sum, i) => sum + i.qty, 0);
  const trayTotal = trayEntries.reduce((sum, i) => sum + i.qty * i.price, 0);

  const trayWhatsAppUrl = useMemo(() => {
    if (!trayEntries.length) return '#';
    const lines = trayEntries.map(
      (i) => `• ${i.qty}× ${i.name} (₹${i.qty * i.price})`
    );
    return buildWhatsAppUrl(
      `Hi The Lazy Leaf! I'd like to enquire about / pre-order these items:\n${lines.join(
        '\n'
      )}\n\nEstimated Subtotal: ₹${trayTotal}`
    );
  }, [trayEntries, trayTotal]);

  const visibleItemCount = useMemo(
    () => filteredGroups.reduce((sum, [, items]) => sum + items.length, 0),
    [filteredGroups]
  );

  return (
    <section className="section" id="menu">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Dine-In Menu</span>
          <h2 className="heading-lg">Every plate, freshly prepared</h2>
          <p className="lead">
            Explore our complete pure vegetarian menu across coffee, coolers, hand-tossed pizzas,
            pastas, South Indian dosas, tandoor starters, and Indo-Chinese favourites. Tap{' '}
            <strong>+</strong> to build a quick list and send it directly on WhatsApp.
          </p>
        </div>

        <div className="menu-toolbar">
          <div className="menu-search-row">
            <div className="menu-search-box">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                id="menu-search"
                className="menu-search-input"
                placeholder="Search dishes, coffee, dosa, paneer…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search menu items"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  style={{
                    position: 'absolute',
                    right: '0.9rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--ink-muted)',
                    display: 'inline-flex',
                    padding: '2px',
                  }}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="menu-veg-note">
              <span className="veg-mark" aria-hidden="true" />
              <span>
                100% Pure Vegetarian ·{' '}
                {visibleItemCount === MENU_ITEMS.length
                  ? `${MENU_ITEMS.length} Menu Items`
                  : `Showing ${visibleItemCount} of ${MENU_ITEMS.length} Items`}
              </span>
            </div>
          </div>

          <div
            className="menu-tabs"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`menu-tab-${cat.id}`}
                aria-selected={activeCategory === cat.id}
                className={`menu-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-groups" role="tabpanel">
          {filteredGroups.length === 0 ? (
            <div className="menu-empty">
              <p className="heading-md" style={{ marginBottom: '0.5rem' }}>
                No dishes matched &ldquo;{query}&rdquo;
              </p>
              <p style={{ color: 'var(--ink-secondary)', marginBottom: '1.25rem' }}>
                Try searching for another item like &ldquo;paneer&rdquo;, &ldquo;dosa&rdquo;, or
                &ldquo;coffee&rdquo;.
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
              >
                Show full menu
              </button>
            </div>
          ) : (
            filteredGroups.map(([groupName, items]) => (
              <div className="menu-group" key={groupName}>
                <div className="menu-group-header">
                  <h3>{groupName}</h3>
                  <span>
                    {items.length} {items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <ul>
                  {items.map((item) => {
                    const qty = tray[item.id] ?? 0;
                    return (
                      <li className="menu-row" key={item.id}>
                        <div className="menu-row-left">
                          <span className="veg-mark" aria-label="Vegetarian" />
                          <span className="menu-item-name">{item.name}</span>
                          {item.popular && (
                            <span className="menu-item-tag">Favourite</span>
                          )}
                        </div>
                        <div className="menu-row-right">
                          <span className="menu-item-price">₹{item.price}</span>
                          {qty === 0 ? (
                            <button
                              type="button"
                              className="qty-btn"
                              aria-label={`Add ${item.name} to order list`}
                              onClick={() => updateQty(item.id, 1)}
                            >
                              <Plus size={14} />
                            </button>
                          ) : (
                            <div className="qty-control" aria-label={`${item.name} quantity`}>
                              <button
                                type="button"
                                className="qty-btn"
                                style={{ width: 24, height: 24 }}
                                aria-label={`Remove one ${item.name}`}
                                onClick={() => updateQty(item.id, -1)}
                              >
                                <Minus size={12} />
                              </button>
                              <span>{qty}</span>
                              <button
                                type="button"
                                className="qty-btn"
                                style={{ width: 24, height: 24 }}
                                aria-label={`Add one more ${item.name}`}
                                onClick={() => updateQty(item.id, 1)}
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="menu-footer-bar">
          <p className="menu-disclaimer">
            <strong>Pricing note:</strong> Dine-in prices shown above are sourced from The Lazy
            Leaf Talwandi menu (excluding applicable taxes). Online delivery platform pricing and
            seasonal specials may vary.
          </p>
          <div className="menu-platform-links">
            <a
              href={BUSINESS.swiggyDeliveryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              Order on Swiggy
              <ExternalLink size={13} />
            </a>
            <a
              href={BUSINESS.districtUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Zomato / District Dining
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>

      {trayCount > 0 && (
        <div className="tray-bar" role="status" aria-live="polite" id="order-tray-bar">
          <div className="tray-summary">
            <strong>
              {trayCount} {trayCount === 1 ? 'item' : 'items'} · ₹{trayTotal}
            </strong>
            <span>Estimated dine-in subtotal</span>
          </div>
          <button
            type="button"
            className="tray-clear"
            onClick={() => setTray({})}
          >
            Clear
          </button>
          <a
            href={trayWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            id="tray-whatsapp-btn"
          >
            <MessageCircle size={15} />
            Send on WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}
