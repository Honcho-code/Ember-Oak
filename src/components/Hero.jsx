import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85',
    heading: 'Where Every Meal',
    headingAccent: 'Tells a Story',
    sub: 'A sanctuary of refined flavours in the heart of Lagos.',
  },
  {
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85',
    heading: 'Crafted With',
    headingAccent: 'Passion & Fire',
    sub: 'From open-flame grill to your table — authenticity in every bite.',
  },
  {
    img: 'https://images.unsplash.com/photo-1550966871-3ed3cfd6f5d1?w=1600&q=85',
    heading: 'Reserve Your',
    headingAccent: 'Perfect Evening',
    sub: 'Intimate dining rooms, impeccable service, unforgettable cuisine.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded,  setLoaded]  = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    setLoaded(true);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (i) => {
    clearInterval(timerRef.current);
    setCurrent(i);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
  };

  const scrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center overflow-hidden">

      {/* ── Slides ── */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${i === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={slide.img}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
      ))}

      {/* Grain texture */}
      <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none z-[2]" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">

          {/* Badge */}
          <div
            className={`
              inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6
              transition-all duration-700 delay-200
              ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <Star size={12} fill="#C8963E" className="text-gold" />
            <span className="text-gold text-xs font-sans tracking-widest uppercase">
              Lagos' Premier Fine Dining
            </span>
          </div>

          {/* Heading */}
          <h1
            key={current}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.08] text-cream mb-5"
            style={{ animation: 'fadeUp 0.8s ease forwards' }}
          >
            {slides[current].heading}
            <br />
            <span className="text-gold italic">{slides[current].headingAccent}</span>
          </h1>

          {/* Subtext */}
          <p
            key={`sub-${current}`}
            className="text-cream-muted font-sans text-lg sm:text-xl font-light leading-relaxed mb-10 max-w-xl"
            style={{ animation: 'fadeUp 0.8s 0.15s ease forwards', opacity: 0 }}
          >
            {slides[current].sub}
          </p>

          {/* CTAs */}
          <div
            className={`
              flex flex-wrap gap-4
              transition-all duration-700 delay-500
              ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-sm"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline text-sm"
            >
              Explore Menu
            </button>
          </div>

          {/* Stats */}
          <div
            className={`
              flex flex-wrap gap-8 mt-14 pt-8 border-t border-white/10
              transition-all duration-700 delay-700
              ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            {[
              { value: '12+', label: 'Years of Excellence' },
              { value: '200+', label: 'Dishes Mastered' },
              { value: '15k+', label: 'Happy Guests' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-3xl text-gold font-medium">{value}</p>
                <p className="text-cream-dim text-xs font-sans tracking-wide mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Slide dots ── */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`dot transition-all duration-300 ${i === current ? 'active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Scroll indicator ── */}
      <button
        onClick={scrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-cream-dim hover:text-gold transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-[10px] font-sans tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>

      {/* ── Gold side accent ── */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden xl:flex flex-col items-center gap-3">
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
        <span className="text-gold/60 text-[10px] tracking-[0.3em] font-sans uppercase" style={{ writingMode: 'vertical-rl' }}>
          Est. 2012
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
      </div>
    </section>
  );
}
