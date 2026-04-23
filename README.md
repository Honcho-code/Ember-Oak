# 🔥 Ember & Oak — Fine Dining Restaurant Website

A fully responsive, production-grade restaurant website built with **React 18 + Tailwind CSS 3 + Vite**.

---

## ✨ Features

- **Hero Slider** — auto-cycling hero with 3 slides, dot navigation & animated text
- **Smooth Scroll + Reveal Animations** — IntersectionObserver-powered stagger animations
- **Smart Navbar** — transparent → frosted glass on scroll, active link tracking, mobile drawer
- **Menu Section** — filterable by category (Starters, Mains, Desserts, Drinks) with image cards
- **Toast Notifications** — fully animated toast system (success / error / warning / info)
- **Reservation Form** — validated multi-step form with time slots, occasion picker & success state
- **Image Lightbox** — gallery with full-screen lightbox viewer
- **Testimonials Carousel** — auto-playing slider with manual controls
- **Newsletter Signup** — footer email capture with toast confirmation
- **Scroll To Top** — smooth scroll button that appears after 500px
- **Fully Responsive** — mobile-first across all breakpoints (xs → 2xl)
- **Custom Logo** — SVG flame + oak leaf mark with brand wordmark

---

## 🗂 Project Structure

```
ember-oak/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Logo.jsx          # SVG brand logo
│   │   ├── Navbar.jsx        # Sticky smart navbar + mobile drawer
│   │   ├── Hero.jsx          # Auto-slider hero section
│   │   ├── About.jsx         # Story + chef profile + pillars
│   │   ├── Menu.jsx          # Filterable menu grid
│   │   ├── Experience.jsx    # Features / unique selling points
│   │   ├── Gallery.jsx       # Masonry gallery + lightbox
│   │   ├── Testimonials.jsx  # Auto-play testimonial carousel
│   │   ├── Reservation.jsx   # Full reservation form
│   │   ├── Footer.jsx        # Full footer with newsletter
│   │   ├── Toast.jsx         # Toast notification container
│   │   └── ScrollToTop.jsx   # Scroll-to-top FAB
│   ├── hooks/
│   │   ├── useScrollAnimation.js  # IntersectionObserver reveal
│   │   └── useToast.js            # Toast context + hook
│   ├── data/
│   │   ├── menuData.js        # Menu items & categories
│   │   └── testimonialsData.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css              # Tailwind + global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Navigate into the project folder
cd ember-oak

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎨 Customisation

| What to change       | Where                              |
|----------------------|------------------------------------|
| Restaurant name      | `src/components/Logo.jsx`          |
| Colour palette       | `tailwind.config.js` → `colors`    |
| Menu items & prices  | `src/data/menuData.js`             |
| Testimonials         | `src/data/testimonialsData.js`     |
| Hero slides          | `src/components/Hero.jsx`          |
| Opening hours        | `src/components/Footer.jsx`        |
| Contact details      | `src/components/Reservation.jsx` + `Footer.jsx` |

---

## 🛠 Tech Stack

| Tool          | Version  | Purpose                 |
|---------------|----------|-------------------------|
| React         | ^18.2    | UI framework            |
| Vite          | ^5.1     | Build tool / dev server |
| Tailwind CSS  | ^3.4     | Utility-first styling   |
| Lucide React  | ^0.383   | Icon library            |

---

## 📄 License

MIT — free to use for commercial restaurant projects.
