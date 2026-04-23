export default function Logo({ size = 40, textSize = 'text-xl' }) {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Flame + leaf mark */}
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="20" fill="#1A1715"/>
        {/* Oak leaf silhouette */}
        <path
          d="M20 32C20 32 10 25 10 17C10 12.5 14.5 9 20 9C25.5 9 30 12.5 30 17C30 25 20 32 20 32Z"
          fill="#2C2820"
        />
        {/* Ember flame */}
        <path
          d="M20 28C20 28 15 23.5 15 19C15 15.7 17 13 20 12C20 15 22 17 22 19C22 20.5 21 22 20 23C21 21 23 19.5 23 17C25 18.5 25 21 25 22C25 25.5 22.5 28 20 28Z"
          fill="#C8963E"
        />
        {/* Small ember dot */}
        <circle cx="20" cy="11" r="1.5" fill="#E0B870" opacity="0.8"/>
        {/* Decorative ring */}
        <circle cx="20" cy="20" r="18" stroke="#C8963E" strokeWidth="0.75" strokeOpacity="0.4"/>
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-light tracking-widest text-cream ${textSize}`}
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          EMBER <span className="text-gold">&</span> OAK
        </span>
        <span className="text-[9px] tracking-[0.28em] text-cream-dim font-sans uppercase mt-0.5">
          Fine Dining
        </span>
      </div>
    </div>
  );
}
