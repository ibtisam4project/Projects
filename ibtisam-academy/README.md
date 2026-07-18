# Ibtisam Academy

A fully responsive, modern landing page for **Ibtisam Academy** — an online education platform built with a beautiful glassmorphism design language.

**Tagline:** *Learn With a Smile — Anytime, Anywhere*

![Tech Stack](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## Features

- **Glassmorphism UI** — Frosted, semi-transparent panels with colorful gradient blobs behind every card section
- **Fully Responsive** — Mobile-first design tested from 320px to 1440px+
- **10 Complete Sections** — Hero, About, Features, Statistics, Testimonials, Pricing, FAQ, Contact, Footer
- **Interactive JavaScript** — Animated counters, testimonial slider, FAQ accordion, pricing toggle, form validation
- **Scroll Animations** — AOS (Animate On Scroll) for smooth section reveals
- **SEO Ready** — Complete meta tags, Open Graph, and semantic HTML5
- **Zero Dependencies** — Plain HTML, CSS, and vanilla JS (CDN only for fonts, icons, AOS)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (custom properties, Grid, Flexbox, clamp()) |
| Script | Vanilla JavaScript (ES5-compatible IIFE) |
| Fonts | [Google Fonts](https://fonts.google.com/) — Poppins & Inter |
| Icons | [Font Awesome 6](https://fontawesome.com/) |
| Animations | [AOS](https://michalsnik.github.io/aos/) |
| Images | [Unsplash](https://unsplash.com/) (hotlinked) |

## Project Structure

```
/
├── index.html          # Main landing page
├── css/
│   └── style.css       # Glassmorphism design system + responsive styles
├── js/
│   └── script.js       # All interactive functionality
├── assets/
│   ├── images/         # Local image assets (optional)
│   └── icons/
│       └── favicon.svg # SVG favicon
├── favicon.ico         # Favicon fallback
└── README.md
```

## Getting Started

### Local Development

No build step required. Open the project in any browser:

**Option 1 — Direct open:**
```bash
# Navigate to the project folder and open index.html in your browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

**Option 2 — Local server (recommended):**
```bash
# Using Python
python -m http.server 8080

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8080
```

Then visit `http://localhost:8080` in your browser.

### Deploy to Vercel

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects it as a static site — no configuration needed
4. Deploy!

Alternatively, use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## Design System

### Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| `--primary` | `#2A4D9B` | Headings, buttons, accents |
| `--secondary` | `#FF7A45` | CTAs, highlights, badges |
| `--dark` | `#12141D` | Footer, dark sections |
| `--light` | `#F8F9FC` | Page background |

### Glassmorphism

All card components use the reusable `.glass-card` class with CSS custom properties for background, blur, border, and shadow. Decorative gradient blobs sit behind glass sections to create the frosted effect.

### Breakpoints

| Range | Target |
|-------|--------|
| 320px–480px | Small phones |
| 481px–576px | Large phones |
| 577px–768px | Small tablets |
| 769px–992px | Tablets |
| 993px–1200px | Small laptops |
| 1201px–1440px | Desktop |
| 1441px+ | Large desktop (max-width container) |

## JavaScript Features

- Sticky/frosted navbar on scroll
- Mobile hamburger menu with slide-in animation
- Smooth scroll for anchor links
- Intersection Observer animated stat counters
- Touch-friendly testimonial slider with autoplay
- FAQ accordion (one open at a time)
- Contact form validation with inline errors
- Monthly/yearly pricing toggle
- AOS scroll animations
- Debounced/throttled scroll and resize listeners

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

Graceful fallback for browsers without `backdrop-filter` support (solid white card backgrounds).

## License

This project is open source and available for personal and commercial use.

---

Built with care for **Ibtisam Academy** — where every learner deserves to smile.
