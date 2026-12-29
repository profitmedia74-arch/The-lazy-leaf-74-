import { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { InstagramIcon } from './Icons';
import {
  BUSINESS,
  WEEKLY_HOURS,
  buildWhatsAppUrl,
  getKotaOpenStatus,
} from '../data/business';

export default function Contact() {
  const status = getKotaOpenStatus();
  const [mode, setMode] = useState('reserve'); // 'reserve' | 'message'
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '19:30',
    guests: '2',
    seating: 'Indoor Botanical Booth',
    message: '',
  });
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const buildFormWhatsAppText = (data, currentMode) => {
    if (currentMode === 'reserve') {
      return `Hi The Lazy Leaf! I'd like to request a table reservation:\n• Name: ${data.name}\n• Phone: ${data.phone}\n• Date: ${data.date || 'Today'}\n• Time: ${data.time}\n• Guests: ${data.guests}\n• Seating Preference: ${data.seating}${
        data.message ? `\n• Notes: ${data.message}` : ''
      }`;
    }
    return `Hi The Lazy Leaf! I have an enquiry from your website:\n• Name: ${data.name}\n• Phone: ${data.phone}\n• Message: ${data.message}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (mode === 'message' && !form.message.trim()) {
      setError('Please share a brief message so our team can help you.');
      return;
    }
    setError('');
    setSubmittedData({ ...form, mode });
  };

  const directWaUrl = buildWhatsAppUrl(
    'Hello The Lazy Leaf! I would like to book a table or enquire about your menu.'
  );

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Visit &amp; Contact</span>
          <h2 className="heading-lg">Find us on Commerce College Road</h2>
          <p className="lead">
            Drop in for a relaxed meal or send us a quick table request below. Our team confirms
            bookings directly over phone or WhatsApp.
          </p>
        </div>

        <div className="contact-grid">
          <div className="reveal">
            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">
                  <MapPin size={19} />
                </div>
                <div>
                  <h3>Address</h3>
                  <p>
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressLine2}
                    <br />
                    {BUSINESS.cityLine}
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">
                  <Phone size={19} />
                </div>
                <div>
                  <h3>Phone</h3>
                  <p>
                    <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
                  </p>
                  <p className="contact-subtext">
                    Dining desk:{' '}
                    <a href={BUSINESS.secondaryPhoneHref}>
                      {BUSINESS.secondaryPhoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon" aria-hidden="true">
                  <InstagramIcon size={19} />
                </div>
                <div>
                  <h3>Instagram</h3>
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {BUSINESS.instagramHandle}
                  </a>
                  <p className="contact-subtext">Daily pours, specials &amp; updates</p>
                </div>
              </div>
            </div>

            <div className="contact-quick-buttons">
              <a href={BUSINESS.phoneHref} className="btn btn-primary" id="contact-call-btn">
                <Phone size={16} />
                Call Now
              </a>
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                id="contact-whatsapp-btn"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                id="contact-directions-btn"
              >
                <Navigation size={16} />
                Directions
              </a>
            </div>

            <div className="hours-card">
              <div className="hours-card-header">
                <h3>Opening Hours</h3>
                <span className={`status-label ${status.isOpen ? 'open' : 'closed'}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {status.isOpen ? 'Open Now' : 'Closed'}
                </span>
              </div>
              <ul className="hours-list">
                {WEEKLY_HOURS.map((entry) => (
                  <li
                    key={entry.day}
                    className={entry.day === status.weekday ? 'today' : ''}
                  >
                    <span>
                      {entry.day}
                      {entry.day === status.weekday ? ' (Today)' : ''}
                    </span>
                    <span>{entry.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="form-card reveal">
            {submittedData ? (
              <div className="form-success" id="form-confirmation">
                <div className="form-success-icon">
                  <CheckCircle2 size={26} />
                </div>
                <h3>
                  {submittedData.mode === 'reserve'
                    ? 'Request ready to confirm'
                    : 'Message prepared'}
                </h3>
                <p>
                  Thank you, <strong>{submittedData.name}</strong>. Because online confirmation is
                  handled directly by our Kota cafe team, tap below to send this request on
                  WhatsApp or call us to lock it in right away.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  <a
                    href={buildWhatsAppUrl(
                      buildFormWhatsAppText(submittedData, submittedData.mode)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={17} />
                    Send via WhatsApp Now
                  </a>
                  <a href={BUSINESS.phoneHref} className="btn btn-outline">
                    <Phone size={16} />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    className="tray-clear"
                    style={{ color: 'var(--ink-secondary)', marginTop: '0.4rem' }}
                    onClick={() => {
                      setSubmittedData(null);
                      setForm({
                        name: '',
                        phone: '',
                        date: '',
                        time: '19:30',
                        guests: '2',
                        seating: 'Indoor Botanical Booth',
                        message: '',
                      });
                    }}
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div
                  className="form-mode-tabs"
                  role="tablist"
                  aria-label="Form type"
                >
                  <button
                    type="button"
                    role="tab"
                    id="tab-reserve"
                    aria-selected={mode === 'reserve'}
                    className={`form-mode-tab ${mode === 'reserve' ? 'active' : ''}`}
                    onClick={() => {
                      setMode('reserve');
                      setError('');
                    }}
                  >
                    Reserve a Table
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="tab-message"
                    aria-selected={mode === 'message'}
                    className={`form-mode-tab ${mode === 'message' ? 'active' : ''}`}
                    onClick={() => {
                      setMode('message');
                      setError('');
                    }}
                  >
                    Send a Message
                  </button>
                </div>

                <form onSubmit={handleSubmit} noValidate id="contact-form">
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="f-name">Full Name *</label>
                      <input
                        id="f-name"
                        name="name"
                        type="text"
                        placeholder="e.g. Aarav Sharma"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="f-phone">Phone / WhatsApp *</label>
                      <input
                        id="f-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {mode === 'reserve' && (
                      <>
                        <div className="field">
                          <label htmlFor="f-date">Date</label>
                          <input
                            id="f-date"
                            name="date"
                            type="date"
                            value={form.date}
                            onChange={handleChange}
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="f-time">Preferred Time</label>
                          <input
                            id="f-time"
                            name="time"
                            type="time"
                            min="11:00"
                            max="22:30"
                            value={form.time}
                            onChange={handleChange}
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="f-guests">Guests</label>
                          <select
                            id="f-guests"
                            name="guests"
                            value={form.guests}
                            onChange={handleChange}
                          >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5-6">5 – 6 Guests</option>
                            <option value="7-10">7 – 10 Guests</option>
                            <option value="10+">10+ (Celebration / Group)</option>
                          </select>
                        </div>

                        <div className="field">
                          <label htmlFor="f-seating">Seating Preference</label>
                          <select
                            id="f-seating"
                            name="seating"
                            value={form.seating}
                            onChange={handleChange}
                          >
                            <option value="Indoor Botanical Booth">Indoor Botanical Booth</option>
                            <option value="Outdoor Garden Courtyard">Outdoor Garden Courtyard</option>
                            <option value="No Preference">No Preference</option>
                          </select>
                        </div>
                      </>
                    )}

                    <div className="field full">
                      <label htmlFor="f-message">
                        {mode === 'reserve'
                          ? 'Special Requests (optional)'
                          : 'Your Message *'}
                      </label>
                      <textarea
                        id="f-message"
                        name="message"
                        placeholder={
                          mode === 'reserve'
                            ? 'Birthday celebration, high chair, Jain/dietary request…'
                            : 'Ask about catering, group bookings, menu items, or directions…'
                        }
                        value={form.message}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="form-error" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="form-submit-row">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      id="form-submit-btn"
                    >
                      {mode === 'reserve' ? 'Prepare Reservation Request' : 'Send Enquiry'}
                    </button>
                    <p
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--ink-muted)',
                        textAlign: 'center',
                      }}
                    >
                      Instant confirmation via WhatsApp or phone · Open daily 11 AM – 11 PM
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        <div className="map-wrapper reveal">
          <iframe
            title="Google Maps location of The Lazy Leaf, B-257 Commerce College Road, Talwandi, Kota"
            src={BUSINESS.mapsEmbedUrl}
            className="map-frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="map-caption-bar">
            <p>
              <strong>{BUSINESS.name}</strong> — {BUSINESS.fullAddress}
            </p>
            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              Open in Google Maps
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
