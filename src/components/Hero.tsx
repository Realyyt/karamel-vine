import { whatsappUrl } from '../lib/contact';

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden grain-overlay grain-strong"
      style={{ backgroundColor: '#8B1A2C' }}
    >
      {/* Pour-in animation overlay */}
      <div className="absolute inset-0 pour-in" style={{ backgroundColor: '#8B1A2C', zIndex: 0 }} />

      {/* SVG Hibiscus watercolor blooms */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
        {/* Large bloom top-right */}
        <svg className="absolute -top-16 -right-16 opacity-20 w-[520px] h-[520px]" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="150" cy="80" rx="45" ry="85" fill="#C4603B" opacity="0.5" />
          <ellipse cx="150" cy="80" rx="45" ry="85" fill="#F5EDD8" opacity="0.15"
            transform="rotate(72 150 150)" />
          <ellipse cx="150" cy="80" rx="45" ry="85" fill="#C97A2A" opacity="0.4"
            transform="rotate(144 150 150)" />
          <ellipse cx="150" cy="80" rx="45" ry="85" fill="#C4603B" opacity="0.35"
            transform="rotate(216 150 150)" />
          <ellipse cx="150" cy="80" rx="45" ry="85" fill="#F5EDD8" opacity="0.2"
            transform="rotate(288 150 150)" />
          <circle cx="150" cy="150" r="28" fill="#C97A2A" opacity="0.7" />
          <circle cx="150" cy="150" r="14" fill="#F5EDD8" opacity="0.5" />
        </svg>

        {/* Medium bloom bottom-left */}
        <svg className="absolute bottom-0 -left-12 opacity-10 w-[360px] h-[360px]" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="150" cy="80" rx="40" ry="75" fill="#C97A2A" opacity="0.6"
            transform="rotate(30 150 150)" />
          <ellipse cx="150" cy="80" rx="40" ry="75" fill="#F5EDD8" opacity="0.3"
            transform="rotate(102 150 150)" />
          <ellipse cx="150" cy="80" rx="40" ry="75" fill="#C4603B" opacity="0.5"
            transform="rotate(174 150 150)" />
          <ellipse cx="150" cy="80" rx="40" ry="75" fill="#C97A2A" opacity="0.4"
            transform="rotate(246 150 150)" />
          <ellipse cx="150" cy="80" rx="40" ry="75" fill="#F5EDD8" opacity="0.3"
            transform="rotate(318 150 150)" />
          <circle cx="150" cy="150" r="22" fill="#C97A2A" opacity="0.8" />
        </svg>
      </div>

      {/* Floating petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 2 }}>
        <svg className="absolute petal-1" style={{ left: '15%', top: '-40px', width: 28, height: 40 }} viewBox="0 0 28 40" fill="none">
          <ellipse cx="14" cy="20" rx="10" ry="18" fill="#F5EDD8" opacity="0.35" />
          <ellipse cx="14" cy="20" rx="5" ry="12" fill="#C97A2A" opacity="0.2" />
        </svg>
        <svg className="absolute petal-2" style={{ left: '72%', top: '-50px', width: 22, height: 32 }} viewBox="0 0 22 32" fill="none">
          <ellipse cx="11" cy="16" rx="8" ry="14" fill="#C4603B" opacity="0.3" />
        </svg>
        <svg className="absolute petal-3" style={{ left: '45%', top: '-30px', width: 18, height: 28 }} viewBox="0 0 18 28" fill="none">
          <ellipse cx="9" cy="14" rx="7" ry="12" fill="#F5EDD8" opacity="0.25" />
        </svg>
        <svg className="absolute petal-4" style={{ left: '88%', top: '-40px', width: 24, height: 36 }} viewBox="0 0 24 36" fill="none">
          <ellipse cx="12" cy="18" rx="9" ry="16" fill="#C97A2A" opacity="0.2" />
        </svg>
      </div>

      {/* Nav */}
      <nav className="relative flex items-center justify-between px-8 md:px-16 pt-8" style={{ zIndex: 10 }}>
        <div className="font-display text-2xl font-bold tracking-wide" style={{ color: '#F5EDD8' }}>
          Karamel Vine
        </div>
        <div className="hidden md:flex items-center gap-8 font-body text-sm font-medium" style={{ color: '#F5EDD8', opacity: 0.85 }}>
          <a href="#range" className="nav-link fade-up-3">The Range</a>
          <a href="#process" className="nav-link fade-up-3">Our Process</a>
          <a href="#order" className="nav-link fade-up-3">Order</a>
        </div>
      </nav>

      {/* Main hero content */}
      <div className="relative flex-1 flex items-center px-8 md:px-16" style={{ zIndex: 10 }}>
        <div className="w-full grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center py-12">
          {/* Text side */}
          <div className="flex flex-col gap-6">
            {/* Eyebrow */}
            <div className="fade-up-1 flex items-center gap-3">
              <div className="w-8 h-px" style={{ backgroundColor: '#C97A2A' }} />
              <span className="font-body text-xs uppercase tracking-[0.2em]" style={{ color: '#C97A2A' }}>
                Premium Nigerian Beverages
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display word-stagger leading-[1.02]" style={{ fontSize: 'clamp(2.6rem, 5.6vw, 5.5rem)', color: '#F5EDD8', fontWeight: 600 }}>
              <span>Poured</span>{' '}
              <span>from</span>{' '}
              <span>nature.</span>
              <br />
              <span style={{ color: '#C97A2A', fontStyle: 'italic' }}>Not</span>{' '}
              <span style={{ fontStyle: 'italic' }}>a lab.</span>
            </h1>

            {/* Sub-headline */}
            <p className="fade-up-2 font-body text-lg leading-relaxed" style={{ color: '#F5EDD8', opacity: 0.8, maxWidth: 420 }}>
              Fresh hibiscus. Real fruits. Zero preservatives.
            </p>

            {/* CTA */}
            <div className="fade-up-3 flex flex-wrap gap-4 mt-2">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order Karamel Vine on WhatsApp"
                className="inline-flex items-center gap-2 px-8 py-4 font-body font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{
                  backgroundColor: '#C97A2A',
                  color: '#F5EDD8',
                  borderRadius: 2,
                  boxShadow: '3px 3px 0 #6B1222',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M19.05 4.91A10 10 0 0 0 12 2a10 10 0 0 0-8.6 14.94L2 22l5.2-1.36A10 10 0 0 0 12 22a10 10 0 0 0 7.05-17.09Zm-7.05 15.4a8.3 8.3 0 0 1-4.25-1.17l-.3-.18-3.08.8.82-3-.2-.31a8.3 8.3 0 1 1 7.01 3.86Zm4.55-6.22c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.57.13-.17.25-.65.8-.8.97-.15.17-.3.19-.55.06a6.83 6.83 0 0 1-2-1.24 7.55 7.55 0 0 1-1.39-1.72c-.14-.25 0-.39.11-.51.11-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.49a.94.94 0 0 0-.68.32 2.85 2.85 0 0 0-.9 2.12c0 1.25.92 2.47 1.05 2.64.13.17 1.82 2.78 4.41 3.9.62.27 1.1.43 1.47.55.62.2 1.18.17 1.62.1.5-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3Z"/>
                </svg>
                Order on WhatsApp
              </a>
              <a
                href="#range"
                className="inline-flex items-center gap-2 px-8 py-4 font-body font-medium text-sm uppercase tracking-wider transition-all duration-300 hover:bg-white hover:bg-opacity-10"
                style={{
                  border: '1.5px solid rgba(245,237,216,0.5)',
                  color: '#F5EDD8',
                  borderRadius: 2,
                }}
              >
                See the Range
              </a>
            </div>

            {/* Floating ingredient tags */}
            <div className="fade-up-3 flex flex-wrap gap-3 mt-4">
              {['Hibiscus Flower ✓', 'No Preservatives ✓', 'Freshly Made ✓'].map((tag) => (
                <span
                  key={tag}
                  className="font-body text-xs px-3 py-1.5 font-medium"
                  style={{
                    border: '1px solid rgba(201,122,42,0.6)',
                    color: '#C97A2A',
                    backgroundColor: 'rgba(201,122,42,0.08)',
                    borderRadius: 2,
                    letterSpacing: '0.05em',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Product illustration side */}
          <div className="relative flex justify-center items-center">
            <HeroProductIllustration />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative flex justify-center pb-8" style={{ zIndex: 10 }}>
        <div className="fade-up-3 flex flex-col items-center gap-2">
          <span className="font-body text-xs uppercase tracking-widest" style={{ color: 'rgba(245,237,216,0.4)' }}>Scroll</span>
          <div className="w-px h-8 relative overflow-hidden" style={{ backgroundColor: 'rgba(245,237,216,0.2)' }}>
            <div
              className="absolute inset-x-0 top-0 h-1/2"
              style={{
                backgroundColor: '#C97A2A',
                animation: 'scrollIndicator 2s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollIndicator {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}

function HeroProductIllustration() {
  return (
    <div className="relative mx-auto w-[260px] h-[400px] md:w-[300px] md:h-[460px] lg:w-[320px] lg:h-[480px]">
      {/* Glow behind bottle */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(139,26,44,0.6) 0%, transparent 70%)',
          filter: 'blur(40px)',
          transform: 'scale(1.2)',
        }}
      />

      {/* The glass / bottle SVG */}
      <svg
        viewBox="0 0 200 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative"
        style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.5))' }}
      >
        <defs>
          <linearGradient id="liquidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A82438" />
            <stop offset="40%" stopColor="#8B1A2C" />
            <stop offset="100%" stopColor="#5A0F1C" />
          </linearGradient>
          <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5EDD8" stopOpacity="0.15" />
            <stop offset="30%" stopColor="#F5EDD8" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#F5EDD8" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#F5EDD8" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="condensGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5EDD8" stopOpacity="0" />
            <stop offset="50%" stopColor="#F5EDD8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F5EDD8" stopOpacity="0" />
          </linearGradient>
          <clipPath id="bottleClip">
            <path d="M72 60 L68 90 L55 120 L50 200 L50 340 Q50 360 100 360 Q150 360 150 340 L150 200 L145 120 L132 90 L128 60 Z" />
          </clipPath>
          <filter id="condensation">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.96  0 0 0 0 0.93  0 0 0 0 0.85  0 0 0 0.3 0" />
          </filter>
        </defs>

        {/* Bottle neck */}
        <path
          d="M80 20 L80 60 L72 60 L68 90 L132 90 L128 60 L120 60 L120 20 Z"
          fill="url(#glassGrad)"
          stroke="rgba(245,237,216,0.25)"
          strokeWidth="1.5"
        />

        {/* Bottle cap */}
        <rect x="78" y="16" width="44" height="12" rx="3" fill="#C97A2A" />
        <rect x="80" y="18" width="40" height="8" rx="2" fill="#E8943A" />

        {/* Bottle body outline */}
        <path
          d="M72 60 L68 90 L55 120 L50 200 L50 340 Q50 360 100 360 Q150 360 150 340 L150 200 L145 120 L132 90 L128 60 Z"
          fill="url(#glassGrad)"
          stroke="rgba(245,237,216,0.3)"
          strokeWidth="1.5"
        />

        {/* Liquid fill */}
        <path
          d="M55 140 L50 200 L50 340 Q50 360 100 360 Q150 360 150 340 L150 200 L145 140 Z"
          fill="url(#liquidGrad)"
          clipPath="url(#bottleClip)"
        />

        {/* Liquid surface ripple */}
        <ellipse cx="100" cy="142" rx="44" ry="6" fill="#C4302A" opacity="0.7" />
        <ellipse cx="100" cy="140" rx="40" ry="4" fill="#D44040" opacity="0.4" />

        {/* Glass highlight - left */}
        <path
          d="M57 130 L54 200 L54 300"
          stroke="rgba(245,237,216,0.35)"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Glass highlight - right edge */}
        <path
          d="M143 130 L146 200 L146 310"
          stroke="rgba(245,237,216,0.15)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Label area */}
        <rect x="62" y="180" width="76" height="90" rx="4" fill="rgba(245,237,216,0.12)" stroke="rgba(245,237,216,0.2)" strokeWidth="1" />
        <text x="100" y="210" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="12" fontWeight="700" fill="rgba(245,237,216,0.9)">KARAMEL</text>
        <text x="100" y="225" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="10" fill="rgba(245,237,216,0.7)">VINE</text>
        <line x1="70" y1="232" x2="130" y2="232" stroke="rgba(201,122,42,0.5)" strokeWidth="0.5" />
        <text x="100" y="248" textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="7" fill="rgba(201,122,42,0.8)" letterSpacing="2">ZOBO</text>
        <text x="100" y="260" textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="6" fill="rgba(245,237,216,0.5)" letterSpacing="1">HIBISCUS DRINK</text>

        {/* Hibiscus garnish floating top */}
        <g transform="translate(140, 85) rotate(20)">
          <ellipse cx="0" cy="-12" rx="7" ry="11" fill="#C4603B" opacity="0.9" />
          <ellipse cx="0" cy="-12" rx="7" ry="11" fill="#C97A2A" opacity="0.7"
            transform="rotate(72 0 0)" />
          <ellipse cx="0" cy="-12" rx="7" ry="11" fill="#C4603B" opacity="0.8"
            transform="rotate(144 0 0)" />
          <ellipse cx="0" cy="-12" rx="7" ry="11" fill="#8B1A2C" opacity="0.6"
            transform="rotate(216 0 0)" />
          <ellipse cx="0" cy="-12" rx="7" ry="11" fill="#C97A2A" opacity="0.7"
            transform="rotate(288 0 0)" />
          <circle cx="0" cy="0" r="4" fill="#F5EDD8" opacity="0.8" />
          <circle cx="0" cy="0" r="2" fill="#C97A2A" />
        </g>

        {/* Ice cubes suggestion */}
        <g opacity="0.2">
          <rect x="65" y="155" width="18" height="14" rx="3" fill="#F5EDD8" transform="rotate(-10 74 162)" />
          <rect x="115" y="152" width="16" height="13" rx="3" fill="#F5EDD8" transform="rotate(8 123 158)" />
        </g>

        {/* Bottom reflection */}
        <ellipse cx="100" cy="356" rx="45" ry="8" fill="rgba(139,26,44,0.4)" />
      </svg>

      {/* Floating label annotations */}
      <FloatingTag text="Fresh Hibiscus" style={{ top: '6%', right: '-8%' }} delay="1.8s" />
      <FloatingTag text="Zero Additives" style={{ bottom: '24%', right: '-10%' }} delay="2.1s" />
      <FloatingTag text="Freshly Brewed" style={{ top: '36%', left: '-8%' }} delay="2.4s" />
    </div>
  );
}

interface FloatingTagProps {
  text: string;
  style: React.CSSProperties;
  delay: string;
}

function FloatingTag({ text, style, delay }: FloatingTagProps) {
  return (
    <div
      className="absolute font-body text-[11px] px-3 py-1.5 font-medium hidden md:flex items-center gap-1.5"
      style={{
        ...style,
        border: '1px solid rgba(201,122,42,0.5)',
        color: '#C97A2A',
        backgroundColor: 'rgba(139,26,44,0.6)',
        backdropFilter: 'blur(8px)',
        borderRadius: 2,
        animation: `fadeUp 0.7s ease forwards`,
        animationDelay: delay,
        opacity: 0,
        whiteSpace: 'nowrap',
        letterSpacing: '0.04em',
      }}
    >
      <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
        <circle cx="3" cy="3" r="3" fill="#C97A2A" />
      </svg>
      {text}
    </div>
  );
}
