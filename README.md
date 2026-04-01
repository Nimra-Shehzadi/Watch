# LUXORA Horlogerie — Luxury Watch Website

> *Masters of Time — A high-end, immersive luxury watch brand website built with pure HTML, CSS & JavaScript.*

![LUXORA](./favicon.png)

---

## 🕰️ Overview

**LUXORA** is a premium luxury watchmaker website showcasing three flagship timepieces with a rich, cinematic user experience. The site features a dark aesthetic, glassmorphism UI, ambient sound engine, 3D tilt interactions, scroll-driven animations, and a bespoke reservation form — all built without any frameworks or dependencies.

---

## ✨ Features

- **Immersive Hero Section** — Full-screen watch showcase with floating spec badges, parallax glow, and a canvas particle system
- **3D Tilt Effect** — Mouse-tracked 3D perspective rotation on the hero watch and collection cards
- **Ambient Sound Engine** — Web Audio API-powered mechanical tick & ambient drone toggle
- **Smooth Scroll Reveal** — Intersection Observer-based fade-in animations for all sections
- **Animated Stat Counters** — Eased counting animations for brand milestone numbers
- **Custom Cursor Glow** — Smooth lag cursor that expands on interactive elements
- **Glassmorphism UI** — Frosted glass cards, buttons, and overlays throughout
- **Responsive Navigation** — Hamburger menu with mobile-friendly layout
- **Reservation Form** — Bespoke order form with validation and confirmation feedback
- **Ripple Click Effects** — Gold ripple on all interactive buttons
- **Lazy Loading** — Images use native lazy loading for performance

---

## 📁 Project Structure

```
Watch/
├── index.html          # Main landing page
├── perpetual.html      # LUXORA Perpetual — product detail page
├── tourbillon.html     # LUXORA Tourbillon — product detail page
├── grand.html          # LUXORA Grand Complication — product detail page
├── story.html          # Brand heritage & Our Story page
├── support.html        # Support, concierge & delivery page
├── style.css           # Main stylesheet (landing page)
├── inner.css           # Shared stylesheet for inner pages
├── script.js           # All interactive JS (cursor, sound, tilt, scroll, etc.)
├── favicon.png         # Brand favicon
├── hero-watch.png      # Hero section watch image
├── perpetual-card.png  # Collection card — Perpetual
├── card-tourbillon.png # Collection card — Tourbillon
├── card-grand.png      # Collection card — Grand Complication
├── perpetual-dial.png  # Product detail — Perpetual dial
├── perpetual-movement.png
├── tourbillon-hero.png
├── tourbillon-dial.png
├── tourbillon-cage.png
├── grand-hero.png
├── grand-movement.png
├── story-bg.png
├── story-atelier.png
├── story-atelier2.png
└── ezgif-frame-*.jpg   # Frame sequence for animated scroll effect (200 frames)
```

---

## 🏗️ Pages

| Page | Description |
|------|-------------|
| `index.html` | Landing page — Hero, Collection, Our Story, Craftsmanship, Reserve, Support, Footer |
| `perpetual.html` | LUXORA Perpetual — CHF 48,500 — Perpetual calendar with moon phase |
| `tourbillon.html` | LUXORA Tourbillon — CHF 124,000 — Flying tourbillon, 320 components |
| `grand.html` | LUXORA Grand Complication — CHF 285,000 — Limited 12 pieces, 7 complications |
| `story.html` | Brand heritage narrative — Founded 1847, Le Locle atelier |
| `support.html` | Private concierge, lifetime service, bespoke delivery |

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| **Primary Font** | Cormorant Garamond (serif) |
| **UI Font** | Inter (sans-serif) |
| **Gold Accent** | `#C9A84C` |
| **Background** | `#0a0906` (near-black warm) |
| **Glass Effect** | `backdrop-filter: blur(12px)` |
| **Aesthetic** | Dark luxury, glassmorphism, gold accents |

---

## 🚀 Getting Started

This is a **pure static website** — no build step, no dependencies, no package manager required.

### Run Locally

Simply open `index.html` in any modern browser:

```bash
# Option 1: Double-click index.html in File Explorer

# Option 2: Use VS Code Live Server extension
# Right-click index.html → "Open with Live Server"

# Option 3: Python simple server
python -m http.server 8080
# Then visit http://localhost:8080
```

### Deploy

Since this is a static site, it can be deployed to any static hosting:

- **GitHub Pages** — Push to a repo and enable Pages from Settings
- **Netlify** — Drag & drop the project folder at [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel** — `vercel deploy` from the project directory

---

## 🖥️ Browser Support

| Browser | Support |
|---------|---------|
| Chrome / Edge | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Mobile (iOS/Android) | ✅ Responsive |

> **Note:** Web Audio API (ambient sound) requires a user gesture before playback — handled by the sound toggle button.

---

## 📦 Tech Stack

| Technology | Usage |
|------------|-------|
| **HTML5** | Semantic structure, accessibility |
| **Vanilla CSS** | Custom properties, glassmorphism, animations |
| **Vanilla JavaScript** | All interactivity (no frameworks) |
| **Web Audio API** | Ambient sound & mechanical tick engine |
| **Canvas API** | Hero particle system |
| **Intersection Observer API** | Scroll reveal & counter animations |
| **Google Fonts** | Cormorant Garamond, Inter |

---

## 👩‍💻 Author

**Designed & Developed by Nimra Shehzadi**

---

## 📄 License

This project is for portfolio and educational purposes. All watch imagery and brand identity are fictional.
