import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import "./MenuGallery.css";

// Caption shown under each photo. Edit the names here any time.
const CAPTIONS: Record<string, string> = {
  "thalis-1": "Telugu Bhojanam Thali",
  "thalis-2": "Classic Andhra Curries & Pappu",
  "thalis-3": "Podis & Ghee",
  "biryanis-1": "Ulavacharu Chicken Biryani",
  "biryanis-2": "Ulavacharu Biryani",
  "biryanis-3": "Nalli Gosht Biryani",
  "starters-1": "Gongura Chicken",
  "starters-2": "Apollo Fish",
  "starters-3": "Spicy Andhra Chicken Fry",
  "sweets-1": "Fall Fudge Assortment",
  "sweets-2": "Butter & Chocolate Croissants",
  "sweets-3": "Fresh Pastry Display",
};

export default function MenuGallery({
  category,
  count = 3,
  ext = "webp",
  fallback,
}: {
  category: string;
  count?: number;
  ext?: string;
  fallback?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState<Set<number>>(() => new Set());
  const [index, setIndex] = useState(0);

  const slides = Array.from({ length: count }, (_, i) => i + 1).filter(
    (n) => !failed.has(n)
  );

  const markFailed = (n: number) =>
    setFailed((prev) => {
      if (prev.has(n)) return prev;
      const next = new Set(prev);
      next.add(n);
      return next;
    });

  const updateIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateIndex, { passive: true });
    return () => el.removeEventListener("scroll", updateIndex);
  }, [updateIndex]);

  const go = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  if (slides.length === 0)
    return fallback ? (
      <div className="menu-art"><img src={fallback} alt={category} /></div>
    ) : null;

  const many = slides.length > 1;
  const atStart = index <= 0;
  const atEnd = index >= slides.length - 1;

  return (
    <div
      className={"mg" + (many ? " mg-many" : "")}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${category} photos`}
      onKeyDown={onKeyDown}
    >
      <div className="mg-track" ref={trackRef} tabIndex={0}>
        {slides.map((n) => {
          const key = `${category}-${n}`;
          const src = `/menu/${key}.${ext}`;
          return (
            <figure className="mg-slide" key={n}>
              <div className="mg-stage" style={{ "--mg-bg": `url(${src})` } as CSSProperties}>
                <img
                  src={src}
                  alt={CAPTIONS[key] ?? `${category} photo ${n}`}
                  loading={n === 1 ? "eager" : "lazy"}
                  draggable="false"
                  onError={() => markFailed(n)}
                />
              </div>
              <figcaption className="mg-cap">{CAPTIONS[key] ?? ""}</figcaption>
            </figure>
          );
        })}
      </div>

      {many && (
        <>
          <button type="button" className="mg-btn mg-prev" onClick={() => go(-1)} disabled={atStart} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" className="mg-btn mg-next" onClick={() => go(1)} disabled={atEnd} aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="mg-dots">
            {slides.map((n, i) => (
              <button
                key={n}
                type="button"
                className={"mg-dot" + (i === index ? " on" : "")}
                onClick={() => goTo(i)}
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}