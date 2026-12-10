import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  Flame,
  Image as ImageIcon,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  Navigation,
  Phone,
  Quote,
  Send,
  Sparkles,
  Star,
  Truck,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';

const restaurant = {
  name: 'Telugu House',
  teluguName: 'తెలుగు హౌస్',
  phone: '+91 99514 73333',
  phoneHref: 'tel:+919951473333',
  address:
    'Door No. 8, Kamayyatopu Centre, 4/1, MG Road, Near Megha Gas Station, Bhagyanagar Colony, Padmaja Nagar, Kanuru, Vijayawada, Andhra Pradesh 520007.',
  directions:
    'https://www.google.com/maps/search/?api=1&query=Telugu+House+Kanuru+Vijayawada',
  mapsEmbed:
    'https://www.google.com/maps?q=Telugu+House+Kanuru+Vijayawada&output=embed',
};

const photos = {
  hero: 'https://images.pexels.com/photos/28674660/pexels-photo-28674660.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  biryani: 'https://images.pexels.com/photos/34159106/pexels-photo-34159106.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  muttonBiryani: 'https://images.pexels.com/photos/16229982/pexels-photo-16229982.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  chickenStarter: 'https://images.pexels.com/photos/12737811/pexels-photo-12737811.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  spinach: 'https://images.pexels.com/photos/5031947/pexels-photo-5031947.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  andhraMeals: 'https://images.pexels.com/photos/32797056/pexels-photo-32797056.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1200',
  chickenCurry: 'https://images.pexels.com/photos/29684985/pexels-photo-29684985.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  muttonCurry: 'https://images.pexels.com/photos/29684989/pexels-photo-29684989.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  fish: 'https://images.pexels.com/photos/37316378/pexels-photo-37316378.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1200',
  apricot: 'https://images.pexels.com/photos/5310395/pexels-photo-5310395.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  dessert: 'https://images.pexels.com/photos/29699512/pexels-photo-29699512.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  beverage: 'https://images.pexels.com/photos/16970621/pexels-photo-16970621.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000',
  interiors: 'https://images.pexels.com/photos/13869876/pexels-photo-13869876.jpeg?auto=compress&cs=tinysrgb&h=1100&w=1600',
  ambience: 'https://images.pexels.com/photos/37968303/pexels-photo-37968303.jpeg?auto=compress&cs=tinysrgb&h=1100&w=1600',
  table: 'https://images.pexels.com/photos/36028724/pexels-photo-36028724.jpeg?auto=compress&cs=tinysrgb&h=1100&w=1600',
};

const menuItems = [
  { name: 'Shahjahan Chicken Biryani', category: 'Biryani', description: 'Long-grain basmati rice, tender chicken and a slow-cooked blend of Andhra spices.', image: photos.biryani, confirmed: true },
  { name: 'Mutton Nalli Gosht Biryani', category: 'Biryani', description: 'A rich biryani layered with bone-in nalli, masala and aromatic rice.', image: photos.muttonBiryani, confirmed: true },
  { name: 'Spiced Chicken 65', category: 'Starters', description: 'Crisp, spiced chicken bites with a gentle Andhra-style kick.', image: photos.chickenStarter, sample: true },
  { name: 'Andhra Vegetarian Meals', category: 'Vegetarian', description: 'Rice, curries and accompaniments inspired by a traditional South Indian thali.', image: photos.andhraMeals, sample: true },
  { name: 'Spinach Delight', category: 'Vegetarian', description: 'A vibrant spinach preparation with toasted spices and fresh herbs.', image: photos.spinach, confirmed: true },
  { name: 'Crispy Fish', category: 'Starters', description: 'Golden-brown fried fish with a bright, spiced finish.', image: photos.fish, sample: true },
  { name: 'Country Chicken Curry', category: 'Non-Vegetarian', description: 'Chicken pieces simmered in a fragrant, deeply seasoned gravy.', image: photos.chickenCurry, sample: true },
  { name: 'Mutton Curry', category: 'Main Course', description: 'Bone-in mutton pieces in a rich Indian masala gravy.', image: photos.muttonCurry, sample: true },
  { name: 'Apricot Delight', category: 'Desserts', description: 'A delicate apricot-led dessert to finish the meal on a sweet note.', image: photos.apricot, confirmed: true },
  { name: 'Fresh Lime Cooler', category: 'Beverages', description: 'A refreshing citrus drink served bright and chilled.', image: photos.beverage, sample: true },
];

const categories = ['All', 'Biryani', 'Starters', 'Vegetarian', 'Non-Vegetarian', 'Main Course', 'Desserts', 'Beverages'];

const galleryItems = [
  { image: photos.hero, label: 'Chicken dum biryani', size: 'large' },
  { image: photos.interiors, label: 'Warm dining ambience', size: 'tall' },
  { image: photos.muttonBiryani, label: 'Mutton nalli biryani', size: 'standard' },
  { image: photos.spinach, label: 'Spinach delight', size: 'standard' },
  { image: photos.chickenCurry, label: 'Traditional chicken curry', size: 'wide' },
  { image: photos.apricot, label: 'Apricot delight', size: 'standard' },
  { image: photos.andhraMeals, label: 'Andhra vegetarian meals', size: 'standard' },
  { image: photos.ambience, label: 'An evening at the table', size: 'wide' },
];

const highlights = [
  { value: '4.5', detail: 'Google Rating', icon: Star },
  { value: '2,566+', detail: 'Google Reviews', icon: Quote },
  { value: 'Andhra', detail: 'Authentic Cuisine', icon: Flame },
  { value: '₹400–₹1,600', detail: 'Approx. per person', icon: UtensilsCrossed },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reservationMessage, setReservationMessage] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') setLightboxIndex((lightboxIndex + 1) % galleryItems.length);
      if (event.key === 'ArrowLeft') setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const filteredMenu = useMemo(
    () => activeCategory === 'All' ? menuItems : menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setReservationMessage('Your reservation request is ready. Please contact the restaurant to confirm availability.');
    form.reset();
  };

  return (
    <div className="site-shell">
      <AnnouncementBar />
      <Header isScrolled={isScrolled} mobileMenuOpen={mobileMenuOpen} onToggle={() => setMobileMenuOpen(!mobileMenuOpen)} onNavigate={scrollTo} />
      <main>
        <HeroSection onExplore={() => scrollTo('menu')} onReserve={() => scrollTo('reservation')} />
        <RestaurantHighlights />
        <AboutSection onExplore={() => scrollTo('menu')} />
        <SignatureDishes onExplore={() => scrollTo('menu')} />
        <MenuSection activeCategory={activeCategory} onCategoryChange={setActiveCategory} filteredMenu={filteredMenu} />
        <WhyVisitSection />
        <GallerySection onOpen={(index) => setLightboxIndex(index)} />
        <ReviewsSection />
        <ReservationSection message={reservationMessage} onSubmit={handleReservation} />
        <LocationSection />
        <FinalCTA onExplore={() => scrollTo('menu')} />
      </main>
      <Footer onNavigate={scrollTo} />
      {lightboxIndex !== null && <Lightbox index={lightboxIndex} onClose={() => setLightboxIndex(null)} onChange={setLightboxIndex} />}
    </div>
  );
}

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <Sparkles size={14} strokeWidth={1.8} />
      <span>Experience the authentic flavours of Andhra at Telugu House.</span>
    </div>
  );
}

function BrandLockup({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`brand-lockup ${light ? 'brand-lockup-light' : ''}`} aria-label="Telugu House home">
      <img src="/Screenshot_2026-12-10_142918.png" alt="Telugu House logo" className="brand-logo" />
      <span className="brand-type">
        <strong>TELUGU HOUSE</strong>
        <span>తెలుగు హౌస్</span>
      </span>
    </a>
  );
}

function Header({ isScrolled, mobileMenuOpen, onToggle, onNavigate }: { isScrolled: boolean; mobileMenuOpen: boolean; onToggle: () => void; onNavigate: (id: string) => void }) {
  const navItems = [
    ['Home', 'home'], ['About Us', 'about'], ['Menu', 'menu'], ['Gallery', 'gallery'], ['Reviews', 'reviews'], ['Contact', 'contact'],
  ];
  return (
    <header className={`site-header ${isScrolled ? 'site-header-scrolled' : ''}`}>
      <div className="container header-inner">
        <BrandLockup />
        <nav className={`desktop-nav ${mobileMenuOpen ? 'mobile-nav-open' : ''}`} aria-label="Primary navigation">
          {navItems.map(([label, id]) => <button key={id} onClick={() => onNavigate(id)}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <button className="button button-small button-primary header-reserve" onClick={() => onNavigate('reservation')}>Reserve a Table <ArrowRight size={15} /></button>
          <button className="mobile-menu-button" onClick={onToggle} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroSection({ onExplore, onReserve }: { onExplore: () => void; onReserve: () => void }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-ornament hero-ornament-one" />
      <div className="hero-ornament hero-ornament-two" />
      <div className="container hero-grid">
        <div className="hero-copy fade-up">
          <div className="eyebrow"><span className="eyebrow-line" /> TELUGU HOUSE <span className="eyebrow-dot" /></div>
          <div className="hero-telugu">తెలుగు హౌస్</div>
          <h1>Experience the<br /><em>Authentic Taste</em><br />of Andhra</h1>
          <p className="hero-lede">Tradition on Every Plate. <span>Happiness in Every Bite.</span></p>
          <p className="hero-telugu-line">తెలుగు రుచులు <span>•</span> మన సంప్రదాయం</p>
          <div className="hero-rule" />
          <div className="hero-actions">
            <button className="button button-primary" onClick={onExplore}>Explore Our Menu <ArrowRight size={16} /></button>
            <button className="text-button" onClick={onReserve}>Reserve Your Table <span className="text-button-arrow">↗</span></button>
          </div>
          <div className="hero-footnote"><span className="hero-footnote-mark">✦</span> Andhra-inspired cuisine <span className="hero-footnote-separator" /> Kanuru, Vijayawada</div>
        </div>
        <div className="hero-visual fade-in">
          <div className="hero-image-wrap">
            <img src={photos.hero} alt="Chicken dum biryani with long-grain rice and visible chicken pieces" />
            <div className="hero-image-tint" />
          </div>
          <div className="hero-badge"><span>THE</span><strong>HOUSE</strong><small>OF FLAVOUR</small></div>
          <div className="hero-caption"><span className="hero-caption-line" /> <span>Slow cooked<br />with soul</span></div>
        </div>
      </div>
      <button className="scroll-cue" onClick={() => document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll to highlights"><span>Scroll to discover</span><ArrowDown size={17} /></button>
    </section>
  );
}

function RestaurantHighlights() {
  return (
    <section className="highlights-section" id="highlights">
      <div className="container highlights-grid">
        {highlights.map(({ value, detail, icon: Icon }) => (
          <div className="highlight-item" key={detail}>
            <Icon size={18} strokeWidth={1.5} className="highlight-icon" />
            <div><strong>{value}</strong><span>{detail}</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, align = 'left' }: { eyebrow: string; title: string; description?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <div className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function AboutSection({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="about-section section-pad" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-image-main"><img src={photos.interiors} alt="Warm, welcoming dining interior" loading="lazy" /></div>
          <div className="about-image-detail"><img src={photos.andhraMeals} alt="Traditional Indian vegetarian meal with rice and curries" loading="lazy" /></div>
          <div className="about-stamp"><span>Telugu</span><strong>రుచులు</strong><small>Since every meal matters</small></div>
        </div>
        <div className="about-copy">
          <SectionHeading eyebrow="Our Story" title="A Taste of Tradition, A Celebration of Flavour" />
          <p className="body-large">Discover the warmth of Telugu hospitality and the rich flavours of Andhra-inspired cuisine at Telugu House. Enjoy delicious food, welcoming service and a comfortable dining experience with your family and friends.</p>
          <div className="about-list">
            {['Authentic Andhra-inspired flavours.', 'Warm hospitality.', 'Comfortable family dining.', 'Delicious food experiences.'].map((item) => <div className="about-list-item" key={item}><span><Check size={13} /></span>{item}</div>)}
          </div>
          <button className="button button-outline" onClick={onExplore}>Explore Our Menu <ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
  );
}

function SignatureDishes({ onExplore }: { onExplore: () => void }) {
  const dishes = [
    { title: 'Shahjahan Chicken Biryani', note: 'Aromatic · Tender · Regal', image: photos.biryani },
    { title: 'Mutton Nalli Gosht Biryani', note: 'Rich · Bone-in · Slow-cooked', image: photos.muttonBiryani },
    { title: 'Spinach Delight', note: 'Fresh · Vibrant · Wholesome', image: photos.spinach },
    { title: 'Apricot Delight', note: 'Silken · Fruity · Delicate', image: photos.apricot },
  ];
  return (
    <section className="signature-section section-pad" id="signature">
      <div className="container">
        <div className="signature-topline"><SectionHeading eyebrow="From Our Kitchen" title="Flavours Worth Celebrating" description="Discover some of the popular favourites at Telugu House." /><button className="text-button desktop-only" onClick={onExplore}>View full menu <ChevronRight size={16} /></button></div>
        <div className="dish-grid">
          {dishes.map((dish, index) => <article className={`dish-card ${index === 0 ? 'dish-card-feature' : 'dish-card-row'}`} key={dish.title}><div className="dish-image"><img src={dish.image} alt={`${dish.title} food photography`} loading="lazy" /><span className="dish-number">0{index + 1}</span></div><div className="dish-card-copy"><p>{dish.note}</p><h3>{dish.title}</h3><span className="dish-arrow"><ArrowRight size={18} /></span></div></article>)}
        </div>
        <div className="mobile-only center-button"><button className="text-button" onClick={onExplore}>View full menu <ChevronRight size={16} /></button></div>
        <p className="photo-disclaimer">Food photography shown for presentation purposes.</p>
      </div>
    </section>
  );
}

function MenuSection({ activeCategory, onCategoryChange, filteredMenu }: { activeCategory: string; onCategoryChange: (category: string) => void; filteredMenu: typeof menuItems }) {
  return (
    <section className="menu-section section-pad" id="menu">
      <div className="container">
        <SectionHeading eyebrow="The Menu" title="Explore Our Menu" description="Discover flavours inspired by Andhra's rich culinary traditions." align="center" />
        <div className="menu-filter" role="tablist" aria-label="Menu categories">
          {categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => onCategoryChange(category)} role="tab" aria-selected={activeCategory === category}>{category}</button>)}
        </div>
        <div className="menu-grid">
          {filteredMenu.map((item) => <article className="menu-card" key={item.name}><div className="menu-card-image"><img src={item.image} alt={`${item.name} food photography`} loading="lazy" /><span className="menu-category">{item.category}</span></div><div className="menu-card-content"><div><h3>{item.name}</h3><p>{item.description}</p></div>{item.confirmed ? <span className="confirmed-mark" title="Popular dish provided by the restaurant"><Check size={14} /></span> : item.sample ? <span className="sample-label">Sample</span> : null}</div></article>)}
        </div>
        <div className="menu-footer"><p>Menu and prices subject to confirmation by the restaurant.</p><a className="button button-outline" href={restaurant.phoneHref}>Call to Enquire <Phone size={15} /></a></div>
      </div>
    </section>
  );
}

function WhyVisitSection() {
  const reasons = [
    { title: 'Authentic Flavours', text: 'Enjoy food inspired by Andhra culinary traditions.', icon: Flame },
    { title: 'Family-Friendly Dining', text: 'A welcoming place to enjoy meals together.', icon: Users },
    { title: 'Warm Hospitality', text: 'A comfortable and pleasant dining experience.', icon: HeartIcon },
    { title: 'Convenient Dining Options', text: 'Dine-in, takeaway and no-contact delivery options.', icon: Truck },
  ];
  return (
    <section className="why-section section-pad">
      <div className="container why-grid">
        <div className="why-copy"><SectionHeading eyebrow="Why Telugu House" title="Come as guests. Leave as family." description="Good food is only the beginning. It is the feeling around the table that brings us back." /><div className="why-detail"><span className="why-detail-icon"><Leaf size={18} /></span><span>Made for sharing, gathering and coming back to.</span></div></div>
        <div className="reasons-grid">{reasons.map(({ title, text, icon: Icon }, index) => <div className="reason-card" key={title}><span className="reason-index">0{index + 1}</span><Icon size={24} strokeWidth={1.5} className="reason-icon" /><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
    </section>
  );
}

function HeartIcon({ size, strokeWidth }: { size?: number; strokeWidth?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" /></svg>;
}

function GallerySection({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section className="gallery-section section-pad" id="gallery">
      <div className="container"><div className="gallery-heading"><SectionHeading eyebrow="A Visual Feast" title="A Feast for the Eyes" description="A glimpse into the flavours, textures and tables that make a meal feel special." /><span className="gallery-side-note"><ImageIcon size={17} /> Explore the gallery</span></div><div className="gallery-grid">{galleryItems.map((item, index) => <button className={`gallery-item gallery-item-${item.size}`} key={item.label} onClick={() => onOpen(index)} aria-label={`Open ${item.label} photo`}><img src={item.image} alt={`Illustrative ${item.label} photography`} loading="lazy" /><span className="gallery-overlay"><span>{item.label}</span><span className="gallery-plus">+</span></span></button>)}</div><p className="photo-disclaimer">Illustrative photography for this website proposal; final restaurant imagery can be added after approval.</p></div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="reviews-section section-pad" id="reviews">
      <div className="container reviews-grid">
        <div className="review-score"><div className="review-score-top"><span className="review-score-number">4.5</span><div className="review-stars">{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill="currentColor" />)}</div></div><p>Google Rating</p><span className="review-count">2,566 Google Reviews</span><a className="button button-cream" href={restaurant.directions} target="_blank" rel="noreferrer">Read More Google Reviews <ExternalLink size={14} /></a></div>
        <div className="reviews-copy"><SectionHeading eyebrow="Kind Words" title="What Our Guests Say" description="The moments guests remember most are often the simplest ones: a delicious plate, a warm welcome and a table shared well." /><div className="review-themes"><div><span>Tasty food</span><span>Friendly staff</span><span>Comfortable family dining</span></div><div><span>Beautiful ambience</span><span>Fast service</span></div></div><p className="review-note"><Quote size={16} /> Themes shown from available customer feedback. Exact review quotations are not reproduced here.</p></div>
      </div>
    </section>
  );
}

function ReservationSection({ message, onSubmit }: { message: string; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  const today = new Date().toISOString().split('T')[0];
  return (
    <section className="reservation-section section-pad" id="reservation">
      <div className="container reservation-grid">
        <div className="reservation-copy"><SectionHeading eyebrow="Make It A Moment" title="Your Table Awaits" description="Planning a family outing or a meal with friends? Get in touch with Telugu House to enquire about your table." /><div className="reservation-callout"><CalendarDays size={20} /><div><strong>Planning ahead?</strong><span>Call us on <a href={restaurant.phoneHref}>{restaurant.phone}</a> to confirm availability.</span></div></div><a className="text-button" href={restaurant.phoneHref}>Call Now <Phone size={15} /></a></div>
        <form className="reservation-form" onSubmit={onSubmit} noValidate><div className="form-row"><label>Full Name<input type="text" name="name" placeholder="Your name" required /></label><label>Phone Number<input type="tel" name="phone" placeholder="+91" pattern="[+0-9 ()-]{10,}" required /></label></div><div className="form-row"><label>Reservation Date<input type="date" name="date" min={today} required /></label><label>Preferred Time<input type="time" name="time" required /></label></div><div className="form-row"><label>Number of Guests<select name="guests" defaultValue="2" required><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option><option value="6+">6+ guests</option></select></label><label>Special Requests<input type="text" name="requests" placeholder="Optional" /></label></div><button className="button button-primary form-submit" type="submit">Request a Reservation <Send size={15} /></button>{message && <div className="reservation-message" role="status"><Check size={17} /> {message}</div>}<p className="form-note">This is a demonstration request form. A reservation is not confirmed until the restaurant responds.</p></form>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section className="location-section section-pad" id="contact">
      <div className="container location-grid">
        <div className="location-map"><iframe title="Telugu House location map" src={restaurant.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        <div className="location-copy"><SectionHeading eyebrow="Find Us" title="Visit Telugu House" description="Bring your appetite. We will take care of the rest." /><div className="contact-list"><div className="contact-item"><span className="contact-icon"><MapPin size={18} /></span><div><strong>Address</strong><p>{restaurant.address}</p></div></div><div className="contact-item"><span className="contact-icon"><Phone size={18} /></span><div><strong>Phone</strong><a href={restaurant.phoneHref}>{restaurant.phone}</a></div></div><div className="contact-item"><span className="contact-icon"><Clock3 size={18} /></span><div><strong>Closing time</strong><p>11:00 PM</p></div></div></div><div className="facility-list"><span>Dine-in</span><span>Takeaway</span><span>No-contact delivery</span></div><div className="location-actions"><a className="button button-primary" href={restaurant.directions} target="_blank" rel="noreferrer">Get Directions <Navigation size={15} /></a><a className="button button-outline" href={restaurant.phoneHref}>Call Now <Phone size={15} /></a></div></div>
      </div>
    </section>
  );
}

function FinalCTA({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="final-cta"><div className="final-cta-image"><img src={photos.ambience} alt="Warm restaurant table ambience" loading="lazy" /></div><div className="final-cta-overlay" /><div className="container final-cta-content"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> THE TELUGU HOUSE MOMENT</div><h2>Good Food.<br /><em>Great Company.</em><br />Beautiful Memories.</h2><p>Make your next dining experience special at Telugu House.</p><div className="final-cta-actions"><button className="button button-primary" onClick={onExplore}>Explore Menu <ArrowRight size={16} /></button><a className="button button-cream" href={restaurant.phoneHref}>Call Now <Phone size={15} /></a></div></div></section>
  );
}

function Footer({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><BrandLockup light /><p>Andhra-inspired flavours, warm hospitality and moments worth sharing.</p><div className="footer-tagline">Tradition on Every Plate.</div></div><div className="footer-links"><strong>Explore</strong><button onClick={() => onNavigate('about')}>About Us</button><button onClick={() => onNavigate('menu')}>Menu</button><button onClick={() => onNavigate('gallery')}>Gallery</button><button onClick={() => onNavigate('reviews')}>Reviews</button></div><div className="footer-contact"><strong>Visit Us</strong><p>{restaurant.address}</p><a href={restaurant.phoneHref}>{restaurant.phone}</a><span>Closing time: 11:00 PM</span><a className="footer-directions" href={restaurant.directions} target="_blank" rel="noreferrer">Google Maps directions <ExternalLink size={13} /></a></div></div><div className="container footer-bottom"><span>© 2026 Telugu House. Website proposal.</span><span>Kanuru · Vijayawada</span></div></footer>
  );
}

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (index: number) => void }) {
  const item = galleryItems[index];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.label} onClick={onClose}><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><button className="lightbox-close" onClick={onClose} aria-label="Close gallery"><X size={21} /></button><img src={item.image} alt={`Illustrative ${item.label} photography`} /><div className="lightbox-caption"><span>{item.label}</span><span>{String(index + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}</span></div><button className="lightbox-prev" onClick={() => onChange((index - 1 + galleryItems.length) % galleryItems.length)} aria-label="Previous image">‹</button><button className="lightbox-next" onClick={() => onChange((index + 1) % galleryItems.length)} aria-label="Next image">›</button></div></div>;
}

export default App;
