import { Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { useState } from 'react';
import { useToast } from '../hooks/useToast';

const navSections = [
  {
    heading: 'Navigate',
    links: [
      { label: 'Home',         href: '#home' },
      { label: 'Our Story',    href: '#about' },
      { label: 'Menu',         href: '#menu' },
      { label: 'The Experience', href: '#experience' },
      { label: 'Gallery',      href: '#gallery' },
      { label: 'Reserve',      href: '#contact' },
    ],
  },
  {
    heading: 'Opening Hours',
    lines: [
      { day: 'Mon – Thursday', time: '12pm – 10pm' },
      { day: 'Friday',         time: '12pm – 11pm' },
      { day: 'Saturday',       time: '12pm – 11pm' },
      { day: 'Sunday Brunch',  time: '11am – 3pm' },
      { day: 'Sunday Dinner',  time: '6pm – 10pm' },
    ],
  },
];

const socials = [
  { icon: <Instagram size={18} />, href: '#', label: 'Instagram' },
  { icon: <Facebook  size={18} />, href: '#', label: 'Facebook'  },
  { icon: <Twitter   size={18} />, href: '#', label: 'Twitter'   },
  { icon: <Youtube   size={18} />, href: '#', label: 'YouTube'   },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      addToast({ type: 'error', title: 'Invalid email', message: 'Please enter a valid email address.' });
      return;
    }
    addToast({ type: 'success', title: 'Subscribed!', message: 'You\'ll receive our latest offers and menus.' });
    setEmail('');
  };

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink border-t border-ink-border">

      {/* ── Top band: newsletter ── */}
      <div className="border-b border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl text-cream font-light">
              Join the Inner Circle
            </h3>
            <p className="text-cream-dim text-sm font-sans mt-1">
              Seasonal menus, exclusive events & members-only offers.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full sm:w-auto max-w-sm gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input flex-1 !py-2.5"
            />
            <button type="submit" className="btn-primary !py-2.5 !px-5 shrink-0">
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand column */}
        <div>
          <Logo size={34} textSize="text-base" />
          <p className="text-cream-dim text-sm font-sans font-light leading-relaxed mt-5 mb-6">
            Fine dining at the heart of Victoria Island, Lagos. Where flavour, fire, and artistry converge.
          </p>
          {/* Socials */}
          <div className="flex gap-2.5">
            {socials.map(({ icon, href, label }) => (
              <a
                key={label} href={href} aria-label={label}
                className="w-9 h-9 rounded-lg bg-ink-soft border border-ink-border flex items-center justify-center text-cream-dim hover:text-gold hover:border-gold/50 transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigate */}
        <div>
          <h4 className="text-cream font-sans font-medium text-sm mb-5 tracking-wide">Navigate</h4>
          <ul className="space-y-2.5">
            {navSections[0].links.map(({ label, href }) => (
              <li key={label}>
                <button
                  onClick={() => handleNav(href)}
                  className="text-cream-dim text-sm font-sans hover:text-gold transition-colors duration-200"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h4 className="text-cream font-sans font-medium text-sm mb-5 tracking-wide">Opening Hours</h4>
          <ul className="space-y-2.5">
            {navSections[1].lines.map(({ day, time }) => (
              <li key={day} className="flex justify-between gap-4 text-sm font-sans">
                <span className="text-cream-dim">{day}</span>
                <span className="text-cream shrink-0">{time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-cream font-sans font-medium text-sm mb-5 tracking-wide">Find Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
              <p className="text-cream-dim text-sm font-sans leading-relaxed">
                14 Kofo Abayomi Street,<br />Victoria Island, Lagos 101241
              </p>
            </li>
            <li className="flex gap-3">
              <Phone size={15} className="text-gold shrink-0 mt-0.5" />
              <div>
                <a href="tel:+2341234567890" className="text-cream-dim text-sm font-sans hover:text-gold transition-colors block">+234 123 456 7890</a>
                <a href="tel:+2349876543210" className="text-cream-dim text-sm font-sans hover:text-gold transition-colors block">+234 987 654 3210</a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail size={15} className="text-gold shrink-0 mt-0.5" />
              <a href="mailto:reservations@emberandoak.com" className="text-cream-dim text-sm font-sans hover:text-gold transition-colors break-all">
                reservations@emberandoak.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-ink-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream-dim text-xs font-sans">
            © {new Date().getFullYear()} Ember &amp; Oak. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-cream-dim text-xs font-sans hover:text-gold transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
