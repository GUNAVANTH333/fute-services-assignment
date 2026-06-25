import { useState, useEffect } from 'react';
import './App.css';

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    );
    document.querySelectorAll('.animate-on-scroll').forEach((el) =>
      observer.observe(el)
    );
    return () => observer.disconnect();
  }, []);
}

const PATHS = {
  pin:      <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z"/><circle cx="12" cy="10" r="3"/></>,
  home:     <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></>,
  rupee:    <><line x1="6" y1="4" x2="18" y2="4"/><line x1="6" y1="9" x2="18" y2="9"/><path d="M6 9a6 6 0 000 5h5"/><path d="M11 14l-5 8"/></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
  crane:    <><rect x="2" y="8" width="9" height="13" rx="1"/><line x1="6" y1="8" x2="6" y2="3"/><line x1="6" y1="3" x2="19" y2="3"/><line x1="19" y1="3" x2="19" y2="9"/><line x1="14" y1="6" x2="19" y2="6"/></>,
  pool:     <><path d="M2 12c2 0 4-2 4-2s2 2 4 2 4-2 4-2 2 2 4 2"/><path d="M2 17c2 0 4-2 4-2s2 2 4 2 4-2 4-2 2 2 4 2"/><path d="M12 5V3M9 6l3-3 3 3"/></>,
  gamepad:  <><rect x="2" y="7" width="20" height="12" rx="3"/><path d="M7 12h4M9 10v4"/><circle cx="15.5" cy="12" r="1" fill="currentColor"/><circle cx="18.5" cy="12" r="1" fill="currentColor"/></>,
  dumbbell: <><line x1="8.5" y1="12" x2="15.5" y2="12"/><rect x="5" y="9.5" width="3.5" height="5" rx="1"/><rect x="15.5" y="9.5" width="3.5" height="5" rx="1"/><rect x="2" y="10.5" width="3" height="3" rx="0.5"/><rect x="19" y="10.5" width="3" height="3" rx="0.5"/></>,
  slide:    <><circle cx="12" cy="5" r="2.5"/><path d="M9 21l3-10 3 4 3-5"/><path d="M3 7l4 4"/></>,
  users:    <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.74"/></>,
  leaf:     <><path d="M12 22V11"/><path d="M5 11c0-5 4-9 7-9s7 4 7 9c0 4-2.5 7.5-7 9-4.5-1.5-7-5-7-9z"/></>,
  star:     <><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></>,
  shield:   <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
  phone:    <><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></>,
  mail:     <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
  sun:      <><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></>,
  moon:     <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></>,
  check:    <><polyline points="20,6 9,17 4,12"/></>,
};

function Icon({ name, size = 18, strokeWidth = 1.8 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}


const FUTE = 'https://futeservices.com/static/media/';

const UNIT_PRICES = {
  '2 BHK': '₹82 Lakhs',
  '3 BHK': '₹1.05 Cr',
  Duplex:  '₹1.65 Cr',
};

const TIME_SLOTS = [
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '2:00 PM - 3:00 PM',
  '4:00 PM - 5:00 PM',
];

const INFO_CARDS = [
  { icon: 'pin',      label: 'Location',       value: 'Sarjapur Road, Bangalore' },
  { icon: 'home',     label: 'Property Type',  value: '2 BHK, 3 BHK & Duplex'   },
  { icon: 'rupee',    label: 'Starting Price', value: '₹82 Lakhs'                },
  { icon: 'calendar', label: 'Possession',     value: 'March 2028'               },
  { icon: 'crane',    label: 'Developer',      value: 'Sky Heights Developers'   },
];

const GALLERY_IMAGES = [
  { src: FUTE + 'residential-1.5e3c24f2.webp', alt: 'Sky Heights Avenue exterior view' },
  { src: FUTE + 'cat1-fute-1.8c40fa36.webp',   alt: 'Premium living space'             },
  { src: FUTE + 'cat1-fute-2.5e11cd95.webp',   alt: 'Elegant interior design'          },
  { src: FUTE + 'cat1-fute-3.52ff39fd.webp',   alt: 'Spacious bedroom suite'           },
  { src: FUTE + 'cat1-fute-4.a5f0aee0.webp',   alt: 'Modern common area'              },
];

const AMENITIES = [
  { icon: 'pool',     label: 'Swimming Pool',        img: FUTE + 'residential-9.023a10b4.webp'  },
  { icon: 'gamepad',  label: 'Indoor Games Room',    img: FUTE + 'residential-4.1966eaba.webp'  },
  { icon: 'dumbbell', label: 'Fitness Centre',       img: FUTE + 'interior-19.0f3d3dde.webp'    },
  { icon: 'slide',    label: "Children's Play Area", img: FUTE + 'residential-13.e84fb649.webp' },
  { icon: 'users',    label: 'Senior Citizen Zone',  img: FUTE + 'cat1-fute-9.ce04e7c8.webp'   },
  { icon: 'leaf',     label: 'Landscaped Garden',    img: FUTE + 'cat1-fute-6.5450e4b6.webp'   },
  { icon: 'star',     label: 'Multipurpose Hall',    img: FUTE + 'cat1-fute-11.4b2b778b.webp'  },
  { icon: 'shield',   label: 'Security & CCTV',      img: FUTE + 'cat1-fute-12.59591243.webp'  },
];

const ABOUT_HIGHLIGHTS = [
  { icon: 'pin',      text: 'Prime location on Sarjapur Road, Bangalore'     },
  { icon: 'home',     text: 'Spacious 2 BHK, 3 BHK & Duplex configurations' },
  { icon: 'leaf',     text: '30+ world-class amenities across 5 lush acres'  },
  { icon: 'calendar', text: 'Ready for possession by March 2028'             },
];

const STATS = [
  { number: '500+',       label: 'Happy Families' },
  { number: 'March 2028', label: 'Possession'     },
  { number: '5 Acres',    label: 'Landscaped'     },
  { number: '24/7',       label: 'Security'       },
];

const INITIAL_FORM = {
  name: '', email: '', phone: '',
  visitDate: '', timeSlot: '', unitType: '', message: '',
};

export default function App() {
  const [theme,     setTheme]     = useState('dark');
  const [formData,  setFormData]  = useState(INITIAL_FORM);
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);

  useScrollAnimation();

  const today = new Date().toISOString().split('T')[0];

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!formData.name.trim())  e.name      = 'Please enter your name';
    if (!formData.email.trim()) e.email     = 'Please enter your email';
    if (!formData.phone.trim()) e.phone     = 'Please enter your phone number';
    if (!formData.visitDate)    e.visitDate = 'Please select visit date';
    else if (formData.visitDate < today) e.visitDate = 'Please select a future date';
    if (!formData.timeSlot)     e.timeSlot  = 'Please select preferred time slot';
    if (!formData.unitType)     e.unitType  = 'Please select interested unit type';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className={`app${theme === 'light' ? ' light' : ''}`}>

      <header className="navbar">
        <div className="navbar-inner">
          <span className="navbar-brand">Sky Heights Avenue</span>
          <nav className="navbar-links">
            <button className="theme-toggle" onClick={toggleTheme}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            <button className="nav-cta" onClick={() => scrollTo('booking')}>Book a Visit</button>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">Starting ₹82 Lakhs</span>
          <h1 className="hero-title">Sky Heights Avenue</h1>
          <p className="hero-tagline">Book Your Dream Home Visit Today</p>
          <button className="btn-primary" onClick={() => scrollTo('booking')}>
            Book a Site Visit
          </button>
        </div>
      </section>

      <section id="overview" className="section">
        <div className="section-header animate-on-scroll">
          <h2 className="section-title">Project Overview</h2>
          <div className="section-divider" />
        </div>

        <div className="specs-strip animate-on-scroll">
          {INFO_CARDS.map((card) => (
            <div key={card.label} className="spec-item">
              <div className="spec-icon">
                <Icon name={card.icon} size={16} strokeWidth={2} />
              </div>
              <span className="spec-label">{card.label}</span>
              <span className="spec-value">{card.value}</span>
            </div>
          ))}
        </div>

        <div className="project-gallery animate-on-scroll">
          <div className="gallery-featured">
            <img src={GALLERY_IMAGES[0].src} alt={GALLERY_IMAGES[0].alt} loading="lazy" />
            <div className="gallery-featured-tag">Sky Heights Avenue</div>
          </div>
          <div className="gallery-grid">
            {GALLERY_IMAGES.slice(1).map((img) => (
              <div key={img.src} className="gallery-item">
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="about-layout animate-on-scroll">
          <div className="about-image-col">
            <div className="about-img-wrap">
              <img
                src={FUTE + 'cat1-fute-1.8c40fa36.webp'}
                alt="Sky Heights Avenue premium living space"
                loading="lazy"
              />
              <div className="about-img-badge">Premium Living</div>
            </div>
          </div>

          <div className="about-content-col">
            <h2 className="section-title about-title">About The Project</h2>
            <div className="section-divider about-divider" />
            <p className="about-text">
              Sky Heights Avenue is a premium residential development on Sarjapur Road,
              Bangalore — thoughtfully designed for families and working professionals
              who seek space, refined design, and an elevated lifestyle. Every unit
              is crafted with meticulous attention to detail, ensuring a home that
              is as functional as it is beautiful.
            </p>
            <ul className="about-highlights">
              {ABOUT_HIGHLIGHTS.map((h) => (
                <li key={h.text} className="about-highlight-item">
                  <span className="about-highlight-icon">
                    <Icon name={h.icon} size={15} strokeWidth={2.2} />
                  </span>
                  <span>{h.text}</span>
                </li>
              ))}
            </ul>
            <button className="btn-primary" onClick={() => scrollTo('booking')}>
              Schedule a Site Visit
            </button>
          </div>
        </div>
      </section>

      <section id="amenities" className="section">
        <div className="section-header animate-on-scroll">
          <h2 className="section-title">World-Class Amenities</h2>
          <div className="section-divider" />
        </div>
        <div className="amenities-grid animate-on-scroll">
          {AMENITIES.map((a) => (
            <div key={a.label} className="amenity-card">
              <img src={a.img} alt={a.label} className="amenity-img" loading="lazy" />
              <div className="amenity-overlay">
                <div className="amenity-icon-wrap">
                  <Icon name={a.icon} size={18} strokeWidth={2} />
                </div>
                <span className="amenity-label">{a.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="stats-wrapper">
        <div className="stats-strip animate-on-scroll">
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <span className="stat-number">{s.number}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section id="booking" className="section">
        <div className="section-header animate-on-scroll">
          <h2 className="section-title">Book a Site Visit</h2>
          <div className="section-divider" />
          <p className="section-subtitle">Schedule your personal tour of Sky Heights Avenue</p>
        </div>

        <div className="form-card animate-on-scroll">
          {submitted ? (
            <div className="success-container">
              <div className="success-icon">
                <Icon name="check" size={32} strokeWidth={2.5} />
              </div>
              <h3 className="success-title">Booking Confirmed</h3>
              <p className="success-message">
                Your site visit has been booked successfully. Our sales team will contact you soon.
              </p>

              <div className="summary-card">
                <h4 className="summary-title">Visit Summary</h4>
                <div className="summary-rows">
                  {[
                    { key: 'Name',       val: formData.name      },
                    { key: 'Phone',      val: formData.phone     },
                    { key: 'Visit Date', val: formData.visitDate },
                    { key: 'Time Slot',  val: formData.timeSlot  },
                    { key: 'Unit Type',  val: formData.unitType  },
                  ].map(({ key, val }) => (
                    <div key={key} className="summary-row">
                      <span className="summary-key">{key}</span>
                      <span className="summary-val">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="btn-secondary" onClick={handleReset}>
                Book Another Visit
              </button>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit} noValidate>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input
                    id="name" name="name" type="text"
                    className={`form-input${errors.name ? ' input-error' : ''}`}
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    id="email" name="email" type="email"
                    className={`form-input${errors.email ? ' input-error' : ''}`}
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone" name="phone" type="tel"
                    className={`form-input${errors.phone ? ' input-error' : ''}`}
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="visitDate">Preferred Visit Date</label>
                  <input
                    id="visitDate" name="visitDate" type="date"
                    className={`form-input${errors.visitDate ? ' input-error' : ''}`}
                    min={today}
                    value={formData.visitDate}
                    onChange={handleChange}
                  />
                  {errors.visitDate && <span className="error-msg">{errors.visitDate}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="timeSlot">Preferred Time Slot</label>
                  <select
                    id="timeSlot" name="timeSlot"
                    className={`form-input form-select${errors.timeSlot ? ' input-error' : ''}`}
                    value={formData.timeSlot}
                    onChange={handleChange}
                  >
                    <option value="">Select a time slot</option>
                    {TIME_SLOTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.timeSlot && <span className="error-msg">{errors.timeSlot}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="unitType">Interested Unit Type</label>
                  <select
                    id="unitType" name="unitType"
                    className={`form-input form-select${errors.unitType ? ' input-error' : ''}`}
                    value={formData.unitType}
                    onChange={handleChange}
                  >
                    <option value="">Select unit type</option>
                    {Object.keys(UNIT_PRICES).map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                  {formData.unitType && (
                    <span className="unit-price">
                      Approx. price: <strong>{UNIT_PRICES[formData.unitType]}</strong>
                    </span>
                  )}
                  {errors.unitType && <span className="error-msg">{errors.unitType}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message (Optional)</label>
                <textarea
                  id="message" name="message"
                  className="form-input form-textarea"
                  placeholder="Any specific requirements or questions..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn-primary btn-full">
                Book Site Visit
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">Sky Heights Avenue</span>
            <p className="footer-desc">Premium Living on Sarjapur Road, Bangalore</p>
          </div>
          <nav className="footer-nav">
            <span className="footer-nav-heading">Quick Links</span>
            <button className="footer-link" onClick={() => scrollTo('overview')}>Overview</button>
            <button className="footer-link" onClick={() => scrollTo('amenities')}>Amenities</button>
            <button className="footer-link" onClick={() => scrollTo('booking')}>Book a Visit</button>
          </nav>
          <div className="footer-contact">
            <span className="footer-nav-heading">Contact</span>
            <span className="footer-contact-row">
              <Icon name="phone" size={14} />
              +91 98765 43210
            </span>
            <span className="footer-contact-row">
              <Icon name="mail" size={14} />
              sales@skyheightsavenue.in
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Sky Heights Developers. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
