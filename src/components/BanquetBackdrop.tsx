import { useEffect, useState } from 'react';
import './BanquetBackdrop.css';

const slides = ['/images/banquet-3.jpg', '/images/banquet-4.jpg'];

export default function BanquetBackdrop() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bb" aria-hidden="true">
      <div className="bb-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((src) => (
          <div className="bb-slide" key={src} style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>
    </div>
  );
}
