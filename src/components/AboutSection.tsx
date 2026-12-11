import { useEffect, useState } from "react";

const SLIDES = [
  { image: "/images/about-restaurant.jpg", label: "The Restaurant",
    text: "A welcoming dining destination serving heirloom Andhra recipes, festive thalis, rich regional biryanis and flavorful pulaos." },
  { image: "/images/banquet.jpg", label: "The Banquet Halls",
    text: "Elegant air-conditioned event spaces for family gatherings, corporate events and wedding receptions of up to 500 guests, with full-service catering." },
  { image: "/images/about-pastries.jpg", label: "The Sweet Shop (Sweet Mantra)",
    text: "Freshly made traditional Telugu sweets, festive gift boxes and savory treats prepared with pure ingredients and time-honored recipes." },
];

const FEATURES = ["Free on-site & street parking", "Wheelchair accessible", "Air-conditioned dining & banquet hall", "Takeaway & online delivery"];

export default function AboutSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i: number) => setActive((i + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => go(active + 1), 4000);
    return () => clearTimeout(timer);
  }, [active, paused]);

  return (
    <section id="about" className="th-about">
      <style>{css}</style>
      <div className="th-wrap">
        <div className="th-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="th-track" style={{ transform: `translateX(-${active * 100}%)` }}>
            {SLIDES.map((s) => (
              <div className="th-slide" key={s.label}>
                <img src={s.image} alt={s.label} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <button type="button" className="th-arrow th-prev" onClick={() => go(active - 1)} aria-label="Previous">&lsaquo;</button>
          <button type="button" className="th-arrow th-next" onClick={() => go(active + 1)} aria-label="Next">&rsaquo;</button>
        </div>

        <div>
          <p className="th-eyebrow">ABOUT TELUGU HOUSE</p>
          <h2>A Taste of Andhra tradition</h2>
          <p className="th-intro">Located in the heart of Kanuru, Vijayawada, Telugu House was founded in 2025 to bring traditional Telugu hospitality under one roof.</p>
          {SLIDES.map((s, i) => (
            <button type="button" key={s.label} className={i === active ? "th-item on" : "th-item"} onClick={() => go(i)}>
              <strong>{s.label}</strong>
              <span>{s.text}</span>
            </button>
          ))}
          <ul className="th-features">
            {FEATURES.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <a className="th-visit" href="#/contact">VISIT US &rarr;</a>
        </div>
      </div>
    </section>
  );
}

const css = `
.th-about { background:#11140d; color:#f5ead6; padding:28px 24px; min-height:calc(100vh - 86px); display:flex; align-items:center; scroll-margin-top:86px; box-sizing:border-box; }
.th-about * { box-sizing:border-box; }
.th-wrap { width:100%; max-width:1240px; margin:0 auto; display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,1fr); gap:48px; align-items:center; }
.th-slider { position:relative; overflow:hidden; border-radius:14px; height:clamp(380px,72vh,600px); }
.th-track { display:flex; height:100%; transition:transform .7s ease; }
.th-slide { flex:0 0 100%; height:100%; position:relative; }
.th-slide img { width:100%; height:100%; object-fit:cover; display:block; }
.th-slide span { position:absolute; left:0; right:0; bottom:0; padding:60px 24px 20px; background:linear-gradient(transparent,rgba(0,0,0,.8)); font-size:24px; color:#fff; }
.th-arrow { position:absolute; top:50%; transform:translateY(-50%); width:40px; height:40px; border:0; border-radius:50%; background:rgba(0,0,0,.55); color:#fff; font-size:24px; cursor:pointer; }
.th-arrow:hover { background:#f97a0a; }
.th-prev { left:12px; }
.th-next { right:12px; }
.th-eyebrow { margin:0 0 8px; color:#f97a0a; font-size:14px; font-weight:700; letter-spacing:.2em; }
.th-about h2 { margin:0 0 8px; font-size:clamp(28px,2.6vw,38px); line-height:1.15; color:#f5ead6; }
.th-intro { margin:0 0 14px; font-size:14px; line-height:1.6; opacity:.7; }
.th-item { display:block; width:100%; margin-bottom:8px; padding:10px 14px; text-align:left; font:inherit; color:inherit; cursor:pointer; background:transparent; border:0; border-left:3px solid rgba(255,255,255,.12); }
.th-item strong { display:block; color:#f97a0a; font-size:15px; }
.th-item span { display:block; font-size:13.5px; line-height:1.5; }
.th-item.on { border-left-color:#f97a0a; background:rgba(249,122,10,.1); }
.th-features { display:grid; grid-template-columns:1fr 1fr; gap:6px 20px; list-style:none; margin:14px 0; padding:0; font-size:13.5px; }
.th-features li::before { content:"\\2713"; color:#f97a0a; margin-right:8px; }
.th-visit { display:inline-block; padding:11px 18px; border:1px solid rgba(245,234,214,.4); border-radius:4px; color:#f5ead6; text-decoration:none; font-weight:700; letter-spacing:.12em; }
@media (max-width:900px) { .th-wrap { grid-template-columns:minmax(0,1fr); gap:24px; } .th-slider { height:340px; } }
`;
