import useReveal from './useReveal';
import AboutSection from './components/AboutSection';
import PromoSlider from './components/PromoSlider';
import BanquetBackdrop from './components/BanquetBackdrop';
import MenuGallery from './components/MenuGallery';
import './components/MenuGallery.css';
import './components/MenuBar.css';
import './components/GalleryLayout.css';
import { FormEvent, useEffect, useState } from 'react';
import {
  Accessibility, ArrowRight, CalendarCheck, Car, Clock3, Cookie, ExternalLink, Flame, Instagram,
  Leaf, MapPin, Menu as MenuIcon, PartyPopper, Phone, Snowflake, Truck, Users, Utensils, X,
} from 'lucide-react';

const R = {
  telugu: '\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41 \u0C39\u0C4C\u0C38\u0C4D',
  phone: '+91 99514 73333',
  tel: 'tel:+919951473333',
  wa: '919951473333',
  address: 'Door No. 8-4/1, Kamayyathopu Centre, MG Road (Bandar Road), Near Megha Gas Station & Opp. Sonovision, Kanuru, Vijayawada, Andhra Pradesh \u2013 520007',
  maps: 'https://www.google.com/maps/search/?api=1&query=Telugu+House+Kanuru+Vijayawada',
  embed: 'https://www.google.com/maps?q=Telugu+House+Kanuru+Vijayawada&output=embed',
  insta: 'https://instagram.com/teluguhouse_',
};
const waLink = (t: string) => `https://wa.me/${R.wa}?text=${encodeURIComponent(t)}`;

type Page = 'home' | 'menu' | 'banquets' | 'contact';
const pages: { id: Page; label: string; title: string }[] = [
  { id: 'home', label: 'Home', title: 'Telugu House | Authentic Andhra Dining, Sweets & Banquets, Kanuru, Vijayawada' },
  { id: 'menu', label: 'Menu', title: 'Menu | Telugu House, Vijayawada' },
  { id: 'banquets', label: 'Banquets', title: 'Banquet Hall & Events | Telugu House, Vijayawada' },
  { id: 'contact', label: 'Contact', title: 'Contact & Reservations | Telugu House, Vijayawada' },
];
const readPage = (): Page => {
  const h = window.location.hash.replace('#/', '').replace('#', '');
  return (['menu', 'banquets', 'contact'] as string[]).includes(h) ? (h as Page) : 'home';
};

const categories = [
  { id: 'thalis', title: 'Traditional Thalis', kicker: 'Telugu Bhojanam', icon: Leaf, image: '/images/thali.jpg',
    blurb: 'Authentic banana-leaf Telugu Bhojanam featuring classic curries, pappu, pachadi, podis and ghee.',
    items: ['Telugu Bhojanam on banana leaf', 'Classic Andhra curries', 'Pappu', 'Pachadi', 'Podis', 'Ghee'] },
  { id: 'biryanis', title: 'Signature Biryanis & Pulaos', kicker: 'Regional favourites', icon: Flame, image: '/images/biryani.jpg',
    blurb: 'Signature regional biryanis and pulaos from the Andhra kitchen.',
    items: ['Ulavacharu Chicken Biryani', 'Ulavacharu Vankaya (Brinjal) Biryani', 'Pachi Mirchi Kodi Pulao', 'Chicken Ghee Roast Biryani', 'Prawns Fry Biryani', 'Nalli Gosht Biryani', 'Shahjahan Biryani'] },
  { id: 'starters', title: 'Andhra Starters & Curries', kicker: 'Bold and spicy', icon: Utensils, image: '/images/starters.jpg',
    blurb: 'Fiery, flavourful starters and curries in the Andhra tradition.',
    items: ['Gongura Prawns', 'Gongura Chicken', 'Telangana Kodi Wings', 'Kottimeera Kodi', 'Boondi Prawns', 'Apollo Fish', 'Vanilla Chicken'] },
  { id: 'sweets', title: 'Desserts & Sweet Mantra', kicker: 'Traditional sweets', icon: Cookie, image: '/images/sweets.jpg',
    blurb: 'Sweet Mantra is our exclusive traditional sweet and home-foods counter.',
    items: ['Ghee Ariselu', 'Venna Undalu', 'Bellam Gavvalu', 'Apricot Delight', 'Fall Fudge Assortment', 'Butter & Chocolate Croissants', 'Fresh Pastry Display'] },
];

const features = [
  { icon: Leaf, title: 'Banana-Leaf Meals', text: 'Traditional Telugu Bhojanam' },
  { icon: Flame, title: 'Signature Biryanis', text: 'Ulavacharu to Nalli Gosht' },
  { icon: Cookie, title: 'Sweet Mantra', text: 'Traditional sweets counter' },
  { icon: PartyPopper, title: 'Banquet Hall', text: 'Up to 500 guests' },
  { icon: Car, title: 'Free Parking', text: 'On-site and street' },
];
const facilities = [
  { icon: Car, text: 'Free on-site & street parking' },
  { icon: Accessibility, text: 'Wheelchair accessible' },
  { icon: Snowflake, text: 'Air-conditioned dining & banquet hall' },
  { icon: Truck, text: 'Takeaway & online delivery' },
];
const partners = [
  { name: 'Swiggy', note: 'Online food delivery', href: 'https://www.swiggy.com', icon: Truck },
  { name: 'Zomato', note: 'Delivery & table reservations', href: 'https://www.zomato.com', icon: Truck },
  { name: 'EazyDiner', note: 'Table reservations & dining offers', href: 'https://www.eazydiner.com', icon: CalendarCheck },
  { name: 'District', note: 'Table reservations & dining offers', href: 'https://www.district.in', icon: CalendarCheck },
  { name: 'Instagram', note: '@teluguhouse_', href: R.insta, icon: Instagram },
];
const gallery = [
  { src: '/images/gallery-1.jpg', alt: 'Telugu House restaurant facade' },
  { src: '/images/gallery-2.jpg', alt: 'Warm modern restaurant seating' },
  { src: '/images/gallery-3.jpg', alt: 'Telugu House streetfront gathering' },
  { src: '/images/gallery-4.jpg', alt: 'Warm Indian restaurant dining scene' },
  { src: '/images/gallery-5.jpg', alt: 'A delicious meal at Telugu House' },
  { src: '/images/gallery-6.jpg', alt: 'Banquet hall' },
];

const navItems = [
  { label: 'Home', id: 'top' },
  { label: 'Menu', id: 'menu' },
  { label: 'Banquets', id: 'banquets' },
  { label: 'About', id: 'about' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
];

function App() {
  useReveal();
  const [page, setPage] = useState<Page>(readPage);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('top');

  useEffect(() => {
    const on = () => { setPage(readPage()); setOpen(false); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.title = pages.find((p) => p.id === page)?.title ?? ''; }, [page]);
  useEffect(() => {
    if (page !== 'home') return;
    const ids = ['menu', 'banquets', 'about', 'gallery', 'contact'];
    const on = () => {
      let cur = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = id;
      }
      setSection(cur);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [page]);
  const goSection = (id: string) => {
    setOpen(false);
    const run = () => {
      if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };
    if (readPage() !== 'home') { window.location.hash = '#/'; setTimeout(run, 150); } else run();
  };

  return (
    <div className="site">
      <Splash />
      <Header page={page} open={open} scrolled={scrolled} onToggle={() => setOpen(!open)} current={page === 'home' ? section : page} onNav={goSection} />
      <main key={page}>
        {page === 'home' && <HomePage />}
        {page === 'menu' && <MenuPage />}
        {page === 'banquets' && <BanquetPage />}
        {page === 'contact' && <ContactPage />}
      </main>
      <Footer />
    </div>
  );
}

function Header({ open, scrolled, onToggle, current, onNav }: { page: Page; open: boolean; scrolled: boolean; onToggle: () => void; current: string; onNav: (id: string) => void }) {
  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="wrap header-inner">
        <a href="#/" className="brand" aria-label="Telugu House home">
          <img src="/logo.png" alt="" className="brand-logo" />
          <span className="brand-type"><strong>TELUGU HOUSE</strong><span lang="te">{R.telugu}</span></span>
        </a>
        <nav className={'nav' + (open ? ' nav-open' : '')} aria-label="Primary">
          {navItems.map((n) => (
            <a key={n.id} href={n.id === 'top' ? '#/' : '#/' + n.id} onClick={(e) => { e.preventDefault(); onNav(n.id); }} className={current === n.id ? 'active' : ''} aria-current={current === n.id ? 'true' : undefined}>{n.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-gold btn-sm header-cta" href="#/contact">Reserve a Table</a>
          <button className="menu-toggle" onClick={onToggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Title({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`title ${center ? 'title-center' : ''}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            
            <div className="hero-script" lang="te">{R.telugu}</div>
            <h1>Telugu <em>House</em></h1>
            <div className="hero-lotus" aria-hidden="true">
              <span />
              <svg width="44" height="26" viewBox="0 0 48 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24 3C30 10 30 19 24 25C18 19 18 10 24 3Z" />
                <path d="M22 25C13 24 7 18 5 10C13 10 19 15 22 25Z" />
                <path d="M26 25C35 24 41 18 43 10C35 10 29 15 26 25Z" />
              </svg>
              <span />
            </div>
            <p className="hero-tagline">is a restaurant, sweet shop (Sweet Mantra), and banquet venue in Kanuru, Vijayawada</p>
            <p className="lede">Celebrating the rich culinary heritage of Andhra Pradesh with traditional banana-leaf meals, signature regional biryanis, artisanal sweets and grand celebrations.</p>
            <div className="actions">
              <a className="btn btn-gold" href="#/menu">Explore Menu <ArrowRight size={16} /></a>
              <a className="btn btn-ghost" href="#/banquets">Book a Banquet</a>
            </div>
            <ul className="hero-facts">
              <li><Clock3 size={16} /> Open daily until 11:00 PM</li>
              <li><Car size={16} /> Free parking</li>
              <li><Snowflake size={16} /> Air-conditioned</li>
            </ul>
          </div>
          <div className="hero-promo"><PromoSlider /></div>
        </div>
      </section>

      <div id="menu" className="home-menu"><MenuSection /></div>

      <section className="section-tight" id="banquets">
        <div className="wrap">
          <div className="banner">
            <BanquetBackdrop />
            <div className="banner-overlay" />
            <div className="banner-copy">
              <div className="eyebrow">Banquet Hall &amp; Private Events</div>
              <h2>Grand celebrations, <em>served the Telugu way.</em></h2>
              <p>Weddings, receptions, birthdays, family gatherings and corporate events in an air-conditioned hall with in-house veg and non-veg catering.</p>
              <div className="banner-stats"><div><strong>120</strong><span>Seated guests</span></div><div><strong>500</strong><span>Floating guests</span></div></div>
              <div className="actions"><a className="btn btn-gold" href="#/banquets">Plan Your Event <ArrowRight size={16} /></a><a className="btn btn-ghost" href={R.tel}><Phone size={15} /> Call Now</a></div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />

      <section className="section alt" id="gallery">
        <div className="wrap">
          <Title eyebrow="Gallery" title="A feast for the eyes" center />
          <div className="th-gallery">
            {[{ src: '/images/gallery-5.jpg', alt: 'A delicious meal at Telugu House' }, { src: '/images/gallery-1.jpg', alt: 'Telugu House restaurant facade' }, { src: '/images/gallery-2.jpg', alt: 'Warm modern restaurant seating' }, { src: '/images/gallery-3.jpg', alt: 'Telugu House streetfront gathering' }, { src: '/images/gallery-4.jpg', alt: 'Warm Indian restaurant dining scene' }].map((g, i) => <figure className="th-photo" key={g.src}><img src={g.src} alt={g.alt} loading="lazy" /><figcaption>{g.alt}</figcaption></figure>)}
          </div>
        </div>
      </section>

      <Partners /><ContactBlock />
    </>
  );
}

function Partners() {
  return (
    <section className="section">
      <div className="wrap">
        <Title eyebrow="Order & Reserve" title="Your table, your way" text="Reserve a table, order delivery, or follow us for updates." center />
        <div className="partner-grid">
          {partners.map(({ name, note, href, icon: Icon }) => (
            <a className="partner" href={href} target="_blank" rel="noreferrer" key={name}>
              <Icon size={22} strokeWidth={1.5} /><strong>{name}</strong><span>{note}</span><ExternalLink size={14} className="partner-ext" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [active, setActive] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === active) ?? categories[0];
  return (
    <>
      <section className="menu-top">
        <div className="wrap">
          <div className="menu-bar" role="group" aria-label="Menu categories">
            {categories.map((c) => (
              <button key={c.id} type="button" className={active === c.id ? 'active' : ''} aria-pressed={active === c.id} onClick={() => setActive(c.id)}>
                <strong>{c.title}</strong>
                <span>{c.items.length} dishes</span>
              </button>
            ))}
          </div>
          <div className="menu-panel">
            {['thalis', 'biryanis', 'starters', 'sweets'].includes(cat.id)
              ? <div className="menu-gallery"><MenuGallery key={cat.id} category={cat.id} ext={cat.id === 'sweets' ? 'jpg' : 'webp'} fallback={cat.image} /></div>
              : <div className="menu-art"><img src={cat.image} alt={cat.title} /></div>}
            <div>
              <div className="eyebrow">{cat.kicker}</div>
              <h2 className="menu-title">{cat.title}</h2>
              <p className="menu-blurb">{cat.blurb}</p>
              <ul className="menu-list">{cat.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <p className="menu-note">Dishes are subject to availability. Call us to enquire.</p>
              <div className="actions"><a className="btn btn-gold" href={R.tel}><Phone size={15} /> Call to Enquire</a><a className="btn btn-ghost" href="#/contact">Reserve a Table</a></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MenuPage() {
  return (
    <>
      <MenuSection />
      <Partners />
    </>
  );
}
function BanquetPage() {
  const amenities = [
    'Air-conditioned banquet hall',
    '1 complimentary air-conditioned changing / bridal room',
    'Exclusive in-house veg and non-veg catering',
    'Outside decorators permitted',
    'In-house sound and music guidelines apply; outside DJs restricted',
    'Outside food and alcohol not permitted',
  ];
  const events = ['Weddings', 'Receptions', 'Birthdays', 'Family gatherings', 'Corporate events'];
  return (
    <>
      <PageHero eyebrow="Banquet Hall & Private Events" title="Celebrate under one roof" text="An air-conditioned banquet hall for weddings, receptions, birthdays, family gatherings and corporate events." image="/images/banquet.jpg" />
      <section className="section">
        <div className="wrap">
          <div className="stat-row">
            <div><strong>120</strong><span>Seated guests</span></div>
            <div><strong>500</strong><span>Floating guests</span></div>
            <div><strong>1</strong><span>Complimentary bridal room</span></div>
          </div>
          <div className="two-col">
            <div>
              <Title eyebrow="Ideal for" title="Every occasion" />
              <ul className="chip-list">{events.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
            <div>
              <Title eyebrow="Amenities & Policies" title="What to expect" />
              <ul className="check-list">{amenities.map((a) => <li key={a}><Users size={18} /> {a}</li>)}</ul>
            </div>
          </div>
          <div className="cta-card">
            <div><h3>Book your date</h3><p>Call us directly. A 50% advance is required to block your dates.</p></div>
            <div className="actions">
              <a className="btn btn-gold" href={R.tel}><Phone size={15} /> {R.phone}</a>
              <a className="btn btn-ghost" href={waLink('Hello Telugu House, I would like to enquire about the banquet hall.')} target="_blank" rel="noreferrer">WhatsApp Enquiry</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [message, setMessage] = useState('');
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0];
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = new FormData(form);
    const text = `Hello Telugu House, I'd like to reserve a table.
Name: ${d.get('name')}
Phone: ${d.get('phone')}
Date: ${d.get('date')}
Time: ${d.get('time')}
Guests: ${d.get('guests')}
Requests: ${d.get('requests') || 'None'}`;
    window.open(waLink(text), '_blank', 'noopener');
    setMessage('WhatsApp is opening. Send the message to complete your request.');
    form.reset();
  };
  return (
    <>
      <PageHero eyebrow="Visit & Reserve" title="We'd love to host you" text="Find us in Kanuru, call ahead, or send a reservation request on WhatsApp." />
      <section className="section">
        <div className="wrap two-col">
          <div className="info-list">
            <div className="info"><MapPin size={20} /><div><strong>Address</strong><p>{R.address}</p></div></div>
            <div className="info"><Phone size={20} /><div><strong>Phone</strong><a href={R.tel}>{R.phone}</a></div></div>
            <div className="info"><Clock3 size={20} /><div><strong>Timings</strong><p>Daily, 9:00 AM &ndash; 11:00 PM<br />Main dining: 12:00 PM &ndash; 11:00 PM</p></div></div>
            <ul className="chip-list">{facilities.map((f) => <li key={f.text}>{f.text}</li>)}</ul>
            <div className="actions"><a className="btn btn-gold" href={R.maps} target="_blank" rel="noreferrer">Get Directions <ArrowRight size={16} /></a><a className="btn btn-ghost" href={R.tel}><Phone size={15} /> Call Now</a></div>
          </div>
          <div className="map"><iframe title="Telugu House location map" src={R.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap form-wrap">
          <Title eyebrow="Table Reservation" title="Request a table" text="Your request is sent via WhatsApp. A reservation is confirmed only when the restaurant replies." />
          <form className="form" onSubmit={submit} noValidate>
            <div className="form-row">
              <label>Full Name<input type="text" name="name" placeholder="Your name" required /></label>
              <label>Phone Number<input type="tel" name="phone" placeholder="+91" pattern="\+?[0-9 \-]{10,15}" required /></label>
            </div>
            <div className="form-row">
              <label>Date<input type="date" name="date" min={today} required /></label>
              <label>Time<input type="time" name="time" required /></label>
            </div>
            <div className="form-row">
              <label>Guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6+</option></select></label>
              <label>Special Requests<input type="text" name="requests" placeholder="Optional" /></label>
            </div>
            <button className="btn btn-gold form-submit" type="submit">Send on WhatsApp</button>
            {message && <div className="form-message" role="status">{message}</div>}
          </form>
        </div>
      </section>
      <Partners />
    </>
  );
}

function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image?: string }) {
  return (
    <section className="page-hero">
      {image === '/images/banquet.jpg' ? <BanquetBackdrop /> : image && <img src={image} alt="" />}
      <div className="page-hero-overlay" />
      <div className="wrap page-hero-copy">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <a href="#/" className="brand"><img src="/logo.png" alt="" className="brand-logo" /><span className="brand-type"><strong>TELUGU HOUSE</strong><span lang="te">{R.telugu}</span></span></a>
          <p className="footer-text">Celebrating the rich culinary heritage of Andhra Pradesh.</p>
          <a className="social" href={R.insta} target="_blank" rel="noreferrer"><Instagram size={16} /> @teluguhouse_</a>
        </div>
        <div className="footer-links"><strong>Explore</strong>{pages.map((p) => <a key={p.id} href={p.id === 'home' ? '#/' : `#/${p.id}`}>{p.label}</a>)}</div>
        <div className="footer-links"><strong>Visit Us</strong><p>{R.address}</p><a href={R.tel}>{R.phone}</a><span>Daily 9:00 AM &ndash; 11:00 PM</span></div>
      </div>
      <div className="wrap footer-bottom"><span>&copy; 2026 Telugu House. All rights reserved.</span><span>Kanuru &middot; Vijayawada</span></div>
    </footer>
  );
}

function ContactBlock() {
  return (
    <section className="section alt" id="contact">
      <div className="wrap two-col">
        <div className="info-list">
          <Title eyebrow="Visit & Reserve" title="Find Telugu House" />
          <div className="info"><MapPin size={20} /><div><strong>Address</strong><p>{R.address}</p></div></div>
          <div className="info"><Phone size={20} /><div><strong>Phone</strong><a href={R.tel}>{R.phone}</a></div></div>
          <div className="info"><Clock3 size={20} /><div><strong>Timings</strong><p>Daily, 9:00 AM &ndash; 11:00 PM<br />Main dining: 12:00 PM &ndash; 11:00 PM</p></div></div>
          <ul className="chip-list">{facilities.map((f) => <li key={f.text}>{f.text}</li>)}</ul>
          <div className="actions">
            <a className="btn btn-gold" href="#/contact">Reserve a Table <ArrowRight size={16} /></a>
            <a className="btn btn-ghost" href={R.maps} target="_blank" rel="noreferrer">Get Directions</a>
          </div>
        </div>
        <div className="map"><iframe title="Telugu House location map" src={R.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </div>
    </section>
  );
}

function Splash() {
  const [phase, setPhase] = useState<'show' | 'hide' | 'done'>(() => {
    try { return sessionStorage.getItem('th-splash') ? 'done' : 'show'; } catch { return 'show'; }
  });
  useEffect(() => {
    if (phase === 'done') return;
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setPhase('hide'), 3300);
    const t2 = setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = '';
      try { sessionStorage.setItem('th-splash', '1'); } catch { /* ignore */ }
    }, 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = ''; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (phase === 'done') return null;
  return (
    <div className={'splash' + (phase === 'hide' ? ' splash-hide' : '')} aria-hidden="true" onClick={() => setPhase('hide')}>
      <div className="splash-logo-wrap">
        <svg className="splash-arcs" viewBox="0 0 200 200" aria-hidden="true">
          <path className="splash-arc" pathLength="1" d="M100 6 A94 94 0 0 1 100 194" />
          <path className="splash-arc splash-arc-b" pathLength="1" d="M100 194 A94 94 0 0 1 100 6" />
          <path className="splash-arc splash-arc-in" pathLength="1" d="M100 14 A86 86 0 0 0 100 186" />
          <path className="splash-arc splash-arc-in splash-arc-in-b" pathLength="1" d="M100 186 A86 86 0 0 0 100 14" />
        </svg>
        <img src="/logo.png?v=2" alt="" className="splash-logo" />
      </div>
      <strong className="splash-name">TELUGU HOUSE</strong>
      <span className="splash-telugu" lang="te">{R.telugu}</span>
      <span className="splash-line" />
    </div>
  );
}

function TypedTitle() {
  const full = 'Telugu House';
  const split = 7; // "Telugu " is white, "House" is orange
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [n, setN] = useState(reduced ? full.length : 0);

  useEffect(() => {
    if (reduced) return;
    let timer = 0;
    let i = 0;
    const tick = () => {
      if (i >= full.length) {
        // fully typed: hold, then clear instantly and start typing again
        timer = window.setTimeout(() => { i = 0; setN(0); timer = window.setTimeout(tick, 500); }, 3000);
        return;
      }
      i += 1;
      setN(i);
      timer = window.setTimeout(tick, 150);
    };
    const wait = () => {
      if (document.querySelector('.splash')) { timer = window.setTimeout(wait, 150); return; }
      timer = window.setTimeout(tick, 350);
    };
    wait();
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const first = full.slice(0, Math.min(n, split));
  const second = n > split ? full.slice(split, n) : '';
  const rest = full.slice(n);
  return (
    <span aria-hidden="true">
      {first}
      {second && <em>{second}</em>}
      {!reduced && <span className="type-caret" />}
      <span style={{ visibility: 'hidden' }}>{rest}</span>
    </span>
  );
}

export default App;
