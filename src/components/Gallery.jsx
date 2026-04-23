import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    alt: 'Beautifully plated dish',
    span: 'col-span-2 row-span-2',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    alt: 'Restaurant interior',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
    alt: 'Fresh ingredients',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
    alt: 'Fine dining setting',
    span: 'col-span-1 row-span-2',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=600&q=80',
    alt: 'Cocktails and drinks',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80',
    alt: 'Dessert presentation',
    span: 'col-span-1 row-span-1',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    alt: 'Kitchen in action',
    span: 'col-span-2 row-span-1',
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (item) => setLightbox(item);
  const closeLightbox = () => setLightbox(null);

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-ink-soft overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-tag reveal mb-4">Gallery</p>
          <span className="gold-line reveal delay-100 mx-auto mb-6 block" />
          <h2 className="section-heading text-5xl sm:text-6xl reveal delay-200 mb-4">
            A Feast for <em className="text-gold not-italic">the Eyes</em>
          </h2>
          <p className="text-cream-dim font-sans font-light max-w-lg mx-auto reveal delay-300">
            Every plate is composed with the same care a painter gives a canvas.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] gap-3 reveal delay-200">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`${item.span} relative overflow-hidden rounded-2xl cursor-pointer group`}
              onClick={() => openLightbox(item)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-all duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-gold/90 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                  <ZoomIn size={16} className="text-ink" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ── Lightbox ── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          style={{ animation: 'fadeIn 0.25s ease' }}
        >
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-ink-card border border-ink-border flex items-center justify-center text-cream-dim hover:text-cream transition-colors"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={18} />
          </button>
          <img
            src={lightbox.src.replace('w=600', 'w=1200').replace('w=800', 'w=1400')}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'fadeUp 0.3s ease' }}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream-dim text-sm font-sans">
            {lightbox.alt}
          </p>
        </div>
      )}
    </section>
  );
}
