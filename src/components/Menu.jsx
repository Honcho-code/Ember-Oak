import { useState } from 'react';
import { menuCategories, menuItems } from '../data/menuData';
import { useToast } from '../hooks/useToast';
import { ShoppingBag } from 'lucide-react';

const badgeColors = {
  "Chef's Pick":  'bg-amber-900/50 text-amber-300 border-amber-700/40',
  'Seasonal':     'bg-emerald-900/50 text-emerald-300 border-emerald-700/40',
  'Signature':    'bg-purple-900/50 text-purple-300 border-purple-700/40',
  'Vegetarian':   'bg-green-900/50 text-green-300 border-green-700/40',
  'Must Try':     'bg-rose-900/50 text-rose-300 border-rose-700/40',
};

function MenuItem({ item, onAdd }) {
  return (
    <div className="group bg-ink-card border border-ink-border rounded-2xl overflow-hidden card-glow transition-all duration-300">
      {/* Image */}
      <div className="img-zoom relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-card via-transparent to-transparent" />
        {item.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-sans font-medium border rounded-full px-2.5 py-1 ${badgeColors[item.badge] ?? 'bg-gold/20 text-gold border-gold/30'}`}>
            {item.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-cream font-sans font-medium text-base leading-snug">{item.name}</h3>
          <span className="text-gold font-display text-lg font-medium shrink-0">{item.price}</span>
        </div>
        <p className="text-cream-dim text-sm font-sans font-light leading-relaxed mb-4">{item.description}</p>

        <button
          onClick={() => onAdd(item)}
          className="w-full flex items-center justify-center gap-2 border border-ink-border rounded-xl py-2.5 text-cream-dim text-sm font-sans hover:border-gold hover:text-gold transition-all duration-200 group-hover:border-gold/50"
        >
          <ShoppingBag size={14} />
          Add to Order
        </button>
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { addToast } = useToast();

  const filtered = activeCategory === 'All'
    ? menuItems
    : menuItems.filter((i) => i.category === activeCategory);

  const handleAdd = (item) => {
    addToast({
      type: 'success',
      title: 'Added to your order',
      message: `${item.name} — ${item.price}`,
    });
  };

  return (
    <section id="menu" className="py-24 lg:py-32 bg-ink-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-tag reveal mb-4">Our Menu</p>
          <span className="gold-line reveal delay-100 mx-auto mb-6 block" />
          <h2 className="section-heading text-5xl sm:text-6xl reveal delay-200 mb-4">
            Taste the <em className="text-gold not-italic">Craft</em>
          </h2>
          <p className="text-cream-dim font-sans font-light max-w-xl mx-auto reveal delay-300">
            A curated selection of dishes prepared with the finest ingredients and a deep love for flavour.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal delay-400">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`tab-pill ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item, i) => (
            <div key={item.id} className={`reveal delay-${Math.min((i % 4) * 100, 400)}`}>
              <MenuItem item={item} onAdd={handleAdd} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14 reveal">
          <p className="text-cream-dim text-sm font-sans mb-4">
            For dietary requirements or full tasting menus, please call us or make a reservation.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Book a Tasting Experience
          </button>
        </div>

      </div>
    </section>
  );
}
