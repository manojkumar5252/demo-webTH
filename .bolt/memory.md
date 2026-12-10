# Project memory

## Product intent & audience

- Telugu House (తెలుగు హౌస్) — authentic Andhra restaurant in Kanuru, Vijayawada; site is a premium frontend demo intended to impress actual restaurant management and serve as future digital identity.
- Target audience: local diners, families, guests searching for Andhra cuisine in Vijayawada (local SEO focus).
- Sections shipped: announcement bar, header, hero, highlights, about, signature dishes, interactive menu, why-visit, gallery, reviews, reservation, location/contact, final CTA, footer.

## Brand personality & voice

- Warm, authentic, premium, family-oriented; honest and transparent tone (no invented claims, reviews, or bookings).
- Tagline: "Tradition on Every Plate." Final CTA theme: "Good Food. Great Company. Beautiful Memories."
- Telugu name (తెలుగు హౌస్) appears alongside English branding (footer/logo context).

## Visual design & UX direction

- Palette: forest-green, cream, terracotta accents, olive/taupe support; supplied logo used unmodified (official logo colors preserved).
- Editorial layout, not card-heavy — varied section structures; subtle, performance-safe animations.
- Typography prioritized as part of premium feel; strong hierarchy (H1/H2/H3 semantic).
- Patterns in place: sticky header, smooth scrolling, mobile nav drawer, menu filters, masonry/editorial gallery with hover zoom + lightbox + smooth transitions, testimonial grid.
- Gallery images: warm lighting, no repeats; hover zoom, click lightbox.
- Forms: labeled accessible fields, clear focus/contrast, validation messages, loading states.
- Forest-green footer with cream text and terracotta accents.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Tailwind + lucide-react (Vite); `@/` path alias; reusable components, centralized restaurant info and theme config (per `.bolt/prompt` global instructions).
- Honesty rules enforced throughout: menu items/prices are sample data with disclaimer "Menu and prices subject to confirmation by the restaurant" + "Call to Enquire" CTA (tel:+919951473333); gallery photos labeled illustrative, not verified premises shots.
- Reviews: 4.5/5, 2,566 Google reviews shown with themed (not fabricated) testimonials; "Read More Google Reviews" links to verified Google Maps listing.
- Reservation form: full validation (required fields, phone format, no past dates); no fake booking confirmation — shows "Your reservation request is ready. Please contact the restaurant to confirm availability." plus Call Now button.
- Contact/location: verified address (Kamayyatopu Centre, MG Road, Kanuru, Vijayawada 520007), phone +91 99514 73333, closing 11:00 PM only (no invented open hours); Google Maps embed + directions URL `https://www.google.com/maps/search/?api=1&query=Telugu+House+Kanuru+Vijayawada`; facilities: dine-in, takeaway, no-contact delivery.
- No social links (no official profiles provided); no backend services; no extra UI/icon dependencies.
- SEO: local-restaurant metadata ("Telugu House | Andhra Restaurant in Kanuru, Vijayawada"), OG tags, Restaurant structured data from verified details only, canonical URL placeholder until domain confirmed, descriptive alt text, lazy-loaded optimized images.
- Prior fixed issue: syntax error in footer markup — keep an eye on JSX closing expressions in footer.

## Open questions & assumptions

- Official domain unknown (canonical placeholder in use); official social profiles not yet provided.
- Real menu items/prices pending restaurant confirmation; current dishes are labeled samples.
- Reservation backend/booking system not integrated — needs wiring when available.
- Real customer review content/photos and verified gallery photography of actual premises/dishes could replace illustrative assets.
- Official logo asset was supplied and used; confirm it remains the canonical brand asset.