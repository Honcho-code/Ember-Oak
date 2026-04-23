import { Award, Leaf, Flame } from 'lucide-react';

const pillars = [
  {
    icon: <Flame size={20} className="text-gold" />,
    title: 'Open-Flame Mastery',
    body: 'Our signature charcoal-fired grill imparts a depth of flavour that no oven can replicate.',
  },
  {
    icon: <Leaf size={20} className="text-gold" />,
    title: 'Farm-to-Table',
    body: 'We partner with local farmers and sustainable fisheries to source the finest seasonal produce.',
  },
  {
    icon: <Award size={20} className="text-gold" />,
    title: 'Award-Winning Craft',
    body: 'Recognised by West Africa Culinary Awards three consecutive years for excellence in fine dining.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Grid: text left, image right ── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div>
            <p className="section-tag reveal reveal-left mb-4">Our Story</p>
            <span className="gold-line reveal reveal-left delay-100 mb-6 block" />

            <h2 className="section-heading text-5xl sm:text-6xl lg:text-7xl mb-6 reveal reveal-left delay-200">
              Cooking with <br />
              <em className="text-gold not-italic">Soul &amp; Fire</em>
            </h2>

            <p className="text-cream-dim font-sans font-light leading-relaxed mb-5 reveal reveal-left delay-300">
              Ember &amp; Oak was born from a simple conviction: that extraordinary food is not just about
              technique — it is about story, memory, and the people gathered around the table.
            </p>
            <p className="text-cream-dim font-sans font-light leading-relaxed mb-8 reveal reveal-left delay-400">
              Founded in 2012 by Executive Chef Kolade Adeyemi, our kitchen honours both classical
              European method and the bold, fragrant heritage of West African cuisine. The result is a
              menu that surprises, comforts, and endures.
            </p>

            <div className="flex items-center gap-5 reveal reveal-left delay-500">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gold/40 shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=120&q=80"
                  alt="Chef Kolade"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-cream font-sans font-medium text-sm">Chef Kolade Adeyemi</p>
                <p className="text-cream-dim text-xs font-sans mt-0.5">Founder &amp; Executive Chef</p>
                <div className="flex gap-0.5 mt-1.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="11" height="11" viewBox="0 0 12 12" fill="#C8963E">
                      <path d="M6 1l1.4 2.8 3.1.45-2.25 2.19.53 3.09L6 7.97 3.22 9.53l.53-3.09L1.5 4.25l3.1-.45z"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: image stack */}
          <div className="relative reveal reveal-right">
            {/* Main image */}
            <div className="img-zoom rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                alt="Chef cooking over open flame"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -left-6 bg-ink-card border border-ink-border rounded-2xl p-5 shadow-2xl max-w-[180px]">
              <p className="font-display text-4xl text-gold font-medium">12+</p>
              <p className="text-cream-dim text-xs font-sans mt-1 leading-snug">Years crafting unforgettable dining</p>
            </div>
            {/* Decorative ring */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full border border-gold/20 pointer-events-none" />
          </div>
        </div>

        {/* ── Pillars ── */}
        <div className="grid sm:grid-cols-3 gap-6 mt-20">
          {pillars.map(({ icon, title, body }, i) => (
            <div
              key={title}
              className={`reveal delay-${(i + 1) * 100} bg-ink-card border border-ink-border rounded-2xl p-6 card-glow`}
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                {icon}
              </div>
              <h3 className="text-cream font-sans font-medium text-base mb-2">{title}</h3>
              <p className="text-cream-dim text-sm font-sans font-light leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
