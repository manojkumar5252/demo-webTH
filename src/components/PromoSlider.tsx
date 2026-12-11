import { useEffect, useState } from 'react';
import './PromoSlider.css';

const promos = [
  { src: '/promos/thali-feast.webp',        title: 'Traditional Banana-Leaf Thali', tag: "Chef's Special" },
  { src: '/promos/mutton-biryani.webp',     title: 'Rustic Mutton Biryani Feast',   tag: 'Weekend Offer' },
  { src: '/promos/ulavacharu-biryani.webp', title: 'Ulavacharu Brinjal Biryani',    tag: 'Must Try' },
  { src: '/promos/gongura-chicken.webp',    title: 'Gongura Chicken Curry',         tag: 'Andhra Signature' },
  { src: '/promos/chicken-fry.webp',        title: 'Spicy Andhra Chicken Fry',      tag: 'Fan Favourite' },
];

export default function PromoSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((n) => (n + 1) % promos.length), 3500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="promo-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="promo-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {promos.map((p, n) => (
          <div className="promo-slide" key={p.src}>
            <img src={p.src} alt={p.title} loading={n === 0 ? 'eager' : 'lazy'} />
            <div className="promo-caption">
              <h3>{p.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="promo-dots">
        {promos.map((_, n) => (
          <button
            key={n}
            aria-label={`Go to slide ${n + 1}`}
            className={n === index ? 'active' : ''}
            onClick={() => setIndex(n)}
          />
        ))}
      </div>
    </div>
  );
}


