import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Logo from './Logo';

const navLinks = [
  { label: 'Home',        href: '#home' },
  { label: 'About',       href: '#about' },
  { label: 'Menu',        href: '#menu' },
  { label: 'Experience',  href: '#experience' },
  { label: 'Gallery',     href: '#gallery' },
  { label: 'Testimonials',href: '#testimonials' },
  { label: 'Contact',     href: '#contact' },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [activeLink,  setActiveLink]  = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Track active section
  useEffect(() => {
    const sections = navLinks.map((l) => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveLink('#' + e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    setActiveLink(href);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── Main bar ── */}
      <header
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-in-out
          ${scrolled
            ? 'bg-ink/95 backdrop-blur-md shadow-[0_1px_0_rgba(200,150,62,0.15)] py-3'
            : 'bg-transparent py-5'}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => handleNav('#home')} className="focus:outline-none">
            <Logo size={36} textSize="text-lg" />
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className={`
                  relative px-4 py-2 text-sm font-sans font-medium transition-colors duration-200 rounded-lg
                  ${activeLink === href ? 'text-gold' : 'text-cream-dim hover:text-cream'}
                `}
              >
                {label}
                {activeLink === href && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+2341234567890"
              className="flex items-center gap-2 text-cream-dim hover:text-cream text-sm transition-colors"
            >
              <Phone size={14} />
              <span>+234 123 456 7890</span>
            </a>
            <button
              onClick={() => handleNav('#contact')}
              className="btn-primary text-sm !py-2.5 !px-5"
            >
              Reserve a Table
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-cream-dim hover:text-cream hover:bg-ink-soft transition-all"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <div
        className={`
          lg:hidden fixed inset-0 z-40 transition-all duration-300
          ${mobileOpen ? 'visible' : 'invisible'}
        `}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-ink/80 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMobileOpen(false)}
        />
        {/* Panel */}
        <div
          className={`
            absolute top-0 right-0 h-full w-72 bg-ink-card border-l border-ink-border
            flex flex-col pt-24 pb-10 px-6 gap-1
            transition-transform duration-350 ease-in-out
            ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          {navLinks.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleNav(href)}
              className={`
                text-left px-4 py-3 rounded-xl font-sans font-medium text-sm transition-all
                ${activeLink === href
                  ? 'bg-gold/10 text-gold'
                  : 'text-cream-dim hover:text-cream hover:bg-ink-soft'}
              `}
            >
              {label}
            </button>
          ))}
          <div className="mt-6 pt-6 border-t border-ink-border">
            <button
              onClick={() => handleNav('#contact')}
              className="btn-primary w-full justify-center"
            >
              Reserve a Table
            </button>
            <a
              href="tel:+2341234567890"
              className="flex items-center justify-center gap-2 text-cream-dim text-sm mt-4 hover:text-cream transition-colors"
            >
              <Phone size={14} />
              +234 123 456 7890
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
