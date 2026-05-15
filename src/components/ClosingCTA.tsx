import { useScrollReveal } from '../hooks/useScrollReveal';
import { whatsappUrl } from '../lib/contact';

export default function ClosingCTA() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="order"
      className="reveal grain-overlay grain-strong relative overflow-hidden py-24 md:py-36 px-6 md:px-16"
      style={{ backgroundColor: '#8B1A2C' }}
    >
      {/* Watercolor hibiscus blooms */}
      <svg
        className="absolute -left-24 -top-24 w-[520px] h-[520px] opacity-20 pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <ellipse
            key={deg}
            cx="150"
            cy="80"
            rx="50"
            ry="95"
            fill={i % 2 === 0 ? '#C4603B' : '#C97A2A'}
            opacity={0.55 - i * 0.05}
            transform={`rotate(${deg} 150 150)`}
          />
        ))}
        <circle cx="150" cy="150" r="32" fill="#C97A2A" opacity="0.7" />
        <circle cx="150" cy="150" r="14" fill="#F5EDD8" opacity="0.6" />
      </svg>
      <svg
        className="absolute -right-32 bottom-0 w-[600px] h-[600px] opacity-15 pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[30, 102, 174, 246, 318].map((deg, i) => (
          <ellipse
            key={deg}
            cx="150"
            cy="80"
            rx="45"
            ry="85"
            fill={i % 2 === 0 ? '#F5EDD8' : '#C4603B'}
            opacity={0.5}
            transform={`rotate(${deg} 150 150)`}
          />
        ))}
      </svg>

      {/* Floating petals */}
      <svg className="absolute petal-1" style={{ left: '12%', top: '-30px', width: 26, height: 38 }} viewBox="0 0 28 40" fill="none">
        <ellipse cx="14" cy="20" rx="10" ry="18" fill="#F5EDD8" opacity="0.35" />
      </svg>
      <svg className="absolute petal-3" style={{ left: '78%', top: '-40px', width: 22, height: 32 }} viewBox="0 0 22 32" fill="none">
        <ellipse cx="11" cy="16" rx="8" ry="14" fill="#C97A2A" opacity="0.3" />
      </svg>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Tiny tag */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-px" style={{ backgroundColor: '#C97A2A' }} />
          <span className="font-body text-xs uppercase tracking-[0.3em]" style={{ color: '#C97A2A' }}>
            One last pour
          </span>
          <div className="w-12 h-px" style={{ backgroundColor: '#C97A2A' }} />
        </div>

        {/* Headline: three words, three lines */}
        <h2
          className="font-display leading-[0.9]"
          style={{
            fontSize: 'clamp(4rem, 11vw, 9rem)',
            color: '#F5EDD8',
            fontWeight: 500,
          }}
        >
          <span className="block">Cold.</span>
          <span className="block" style={{ fontStyle: 'italic', color: '#C97A2A' }}>Fresh.</span>
          <span className="block">Real.</span>
        </h2>

        {/* Sub-text */}
        <p
          className="font-body mt-10 mx-auto max-w-md text-base md:text-lg leading-relaxed"
          style={{ color: 'rgba(245,237,216,0.8)' }}
        >
          Order Karamel Vine for delivery — or find us at your nearest stockist.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order Karamel Vine on WhatsApp"
            className="inline-flex items-center gap-2 px-9 py-4 font-body font-semibold text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
            style={{
              backgroundColor: '#C97A2A',
              color: '#F5EDD8',
              borderRadius: 2,
              boxShadow: '4px 4px 0 #5A0F1C',
            }}
          >
            {/* WhatsApp glyph */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M19.05 4.91A10 10 0 0 0 12 2a10 10 0 0 0-8.6 14.94L2 22l5.2-1.36A10 10 0 0 0 12 22a10 10 0 0 0 7.05-17.09Zm-7.05 15.4a8.3 8.3 0 0 1-4.25-1.17l-.3-.18-3.08.8.82-3-.2-.31a8.3 8.3 0 1 1 7.01 3.86Zm4.55-6.22c-.25-.13-1.47-.72-1.7-.8-.23-.09-.4-.13-.57.13-.17.25-.65.8-.8.97-.15.17-.3.19-.55.06a6.83 6.83 0 0 1-2-1.24 7.55 7.55 0 0 1-1.39-1.72c-.14-.25 0-.39.11-.51.11-.11.25-.3.38-.45.13-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.49a.94.94 0 0 0-.68.32 2.85 2.85 0 0 0-.9 2.12c0 1.25.92 2.47 1.05 2.64.13.17 1.82 2.78 4.41 3.9.62.27 1.1.43 1.47.55.62.2 1.18.17 1.62.1.5-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3Z"/>
            </svg>
            Order Now
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-9 py-4 font-body font-medium text-sm uppercase tracking-[0.15em] transition-all duration-300 hover:bg-white/10"
            style={{
              border: '1.5px solid rgba(245,237,216,0.7)',
              color: '#F5EDD8',
              borderRadius: 2,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 1 C 4.5 1 2 3.5 2 7 C 2 11 8 15 8 15 C 8 15 14 11 14 7 C 14 3.5 11.5 1 8 1Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
              <circle cx="8" cy="7" r="2" stroke="currentColor" strokeWidth="1.4" fill="none" />
            </svg>
            Find a Stockist
          </a>
        </div>

        {/* Tiny trust strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-[11px] uppercase tracking-[0.2em]" style={{ color: 'rgba(245,237,216,0.55)' }}>
          <span>· Bottled in Nigeria</span>
          <span>· Brewed daily</span>
          <span>· No preservatives</span>
          <span>· Ships nationwide</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative max-w-6xl mx-auto mt-20 md:mt-28 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: 'rgba(245,237,216,0.15)' }}>
        <div className="font-display text-xl tracking-wide" style={{ color: '#F5EDD8' }}>
          Karamel Vine
        </div>
        <div className="font-body text-xs uppercase tracking-[0.2em]" style={{ color: 'rgba(245,237,216,0.5)' }}>
          © {new Date().getFullYear()} · Poured from nature.
        </div>
      </footer>
    </section>
  );
}
