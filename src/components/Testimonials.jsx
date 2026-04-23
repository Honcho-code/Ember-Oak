import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonialsData';

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 12 12"
          fill={i < rating ? '#C8963E' : '#2C2820'}>
          <path d="M6 1l1.4 2.8 3.1.45-2.25 2.19.53 3.09L6 7.97 3.22 9.53l.53-3.09L1.5 4.25l3.1-.45z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(null); // 'left' | 'right'
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => navigate('right'), 7000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const navigate = (dir) => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) =>
        dir === 'right'
          ? (c + 1) % testimonials.length
          : (c - 1 + testimonials.length) % testimonials.length
      );
      setAnimating(false);
    }, 350);
    startTimer();
  };

  const goTo = (i) => {
    if (i === current || animating) return;
    setDirection(i > current ? 'right' : 'left');
    setAnimating(true);
    setTimeout(() => { setCurrent(i); setAnimating(false); }, 350);
    startTimer();
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-ink relative overflow-hidden">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #C8963E 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-tag reveal mb-4">Testimonials</p>
          <span className="gold-line reveal delay-100 mx-auto mb-6 block" />
          <h2 className="section-heading text-5xl sm:text-6xl reveal delay-200">
            Voices of Our <em className="text-gold not-italic">Guests</em>
          </h2>
        </div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-ink-card border border-ink-border rounded-3xl p-8 sm:p-12 reveal delay-300">
            {/* Big quote icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote size={64} className="text-gold" />
            </div>

            {/* Stars */}
            <div className="mb-6">
              <StarRating rating={t.rating} />
            </div>

            {/* Quote text */}
            <blockquote
              className={`font-display text-xl sm:text-2xl lg:text-3xl text-cream font-light leading-relaxed mb-8 transition-all duration-350
                ${animating
                  ? direction === 'right' ? 'opacity-0 -translate-x-6' : 'opacity-0 translate-x-6'
                  : 'opacity-100 translate-x-0'
                }`}
            >
              "{t.text}"
            </blockquote>

            {/* Author */}
            <div
              className={`flex items-center gap-4 transition-all duration-350
                ${animating ? 'opacity-0' : 'opacity-100'}`}
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
              />
              <div>
                <p className="text-cream font-sans font-medium text-sm">{t.name}</p>
                <p className="text-cream-dim text-xs font-sans mt-0.5">{t.role}</p>
              </div>
            </div>

            {/* Navigation arrows */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-ink-border justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => goTo(i)} className={`dot ${i === current ? 'active' : ''}`} aria-label={`Testimonial ${i + 1}`} />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate('left')}
                  className="w-10 h-10 rounded-full border border-ink-border flex items-center justify-center text-cream-dim hover:border-gold hover:text-gold transition-all duration-200"
                  aria-label="Previous"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => navigate('right')}
                  className="w-10 h-10 rounded-full border border-ink-border flex items-center justify-center text-cream-dim hover:border-gold hover:text-gold transition-all duration-200"
                  aria-label="Next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Logos / press row */}
        <div className="mt-16 text-center reveal">
          <p className="text-cream-dim text-xs font-sans tracking-widest uppercase mb-6">
            As Seen In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            {['Vogue Nigeria', 'Lagos Gourmet', 'Fine Dining Africa', 'The Guardian NG', 'Condé Nast Traveller'].map((pub) => (
              <span key={pub} className="font-display text-lg text-cream tracking-wide">{pub}</span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
