import {
  Utensils, Wine, Users, Clock, Music, Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: <Utensils size={22} className="text-gold" />,
    title: 'Chef\'s Table Experience',
    body: 'Sit steps from the kitchen and watch our culinary team craft an exclusive 7-course degustation menu just for you.',
  },
  {
    icon: <Wine size={22} className="text-gold" />,
    title: 'Curated Wine Cellar',
    body: 'Over 300 labels spanning Old World classics to emerging African and New World vineyards, guided by our sommelier.',
  },
  {
    icon: <Users size={22} className="text-gold" />,
    title: 'Private Dining Rooms',
    body: 'Two beautifully appointed private rooms for corporate events, anniversaries, or intimate celebrations, seating 8–30.',
  },
  {
    icon: <Clock size={22} className="text-gold" />,
    title: 'Sunday Brunch',
    body: 'A relaxed weekend brunch spread of free-flowing champagne, artisanal breads, and seasonal plates from 11am–3pm.',
  },
  {
    icon: <Music size={22} className="text-gold" />,
    title: 'Live Jazz Evenings',
    body: 'Every Friday and Saturday, resident jazz trio sets the mood as you dine under the warm glow of our chandeliers.',
  },
  {
    icon: <Sparkles size={22} className="text-gold" />,
    title: 'Bespoke Celebrations',
    body: 'Let our events team craft a fully bespoke experience — from floral decor to personalised menus and gifts.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-ink relative overflow-hidden">

      {/* Decorative gold circle */}
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold/8 pointer-events-none" />
      <div className="absolute -right-48 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="section-tag reveal mb-4">The Experience</p>
          <span className="gold-line reveal delay-100 mb-6 block" />
          <h2 className="section-heading text-5xl sm:text-6xl reveal delay-200 mb-5">
            More Than <br />
            <em className="text-gold not-italic">Just a Meal</em>
          </h2>
          <p className="text-cream-dim font-sans font-light leading-relaxed reveal delay-300">
            At Ember &amp; Oak, every visit is a full sensory journey. From the moment you arrive to
            the last sip of dessert wine, we orchestrate an experience you will want to relive.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon, title, body }, i) => (
            <div
              key={title}
              className={`reveal delay-${(i % 3) * 100} bg-ink-card border border-ink-border rounded-2xl p-7 card-glow group`}
            >
              <div className="w-12 h-12 rounded-2xl bg-gold/8 border border-gold/20 flex items-center justify-center mb-5 group-hover:bg-gold/15 transition-colors duration-300">
                {icon}
              </div>
              <h3 className="text-cream font-sans font-medium text-base mb-2.5">{title}</h3>
              <p className="text-cream-dim text-sm font-sans font-light leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 rounded-2xl overflow-hidden relative reveal">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80"
            alt="Private dining room"
            className="w-full h-56 sm:h-72 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent flex items-center px-8 sm:px-12">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl text-cream font-light mb-3">
                Host Your Next <span className="text-gold italic">Special Occasion</span>
              </h3>
              <p className="text-cream-dim text-sm font-sans mb-5 max-w-md">
                Our events team is ready to design a celebration as unique as you are.
              </p>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary text-sm"
              >
                Enquire About Events
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
