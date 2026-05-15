import { useScrollReveal } from '../hooks/useScrollReveal';

type Quote = {
  text: string;
  attribution: string;
  size?: 'sm' | 'md' | 'lg';
};

const quotes: Quote[] = [
  { text: 'Tastes like my mum made it.', attribution: 'Adaeze, Lagos', size: 'lg' },
  { text: 'I checked the ingredients. Three times.', attribution: 'Tunde, Abuja', size: 'md' },
  { text: 'Finally.', attribution: 'Bisi, Port Harcourt', size: 'lg' },
  { text: 'You can actually smell the hibiscus.', attribution: 'Femi, Ibadan', size: 'sm' },
  { text: 'Cold, in a glass, on the balcony. Done.', attribution: 'Ngozi, Enugu', size: 'md' },
  { text: 'My kids drink it instead of soda. Wild.', attribution: 'Hauwa, Kano', size: 'sm' },
];

export default function SocialProof() {
  const ref = useScrollReveal<HTMLElement>();
  const gridRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className="reveal grain-overlay relative overflow-hidden py-24 md:py-32 px-6 md:px-16"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 30%, #E8943A 0%, #C97A2A 45%, #8B5018 100%)',
      }}
    >
      {/* Soft watercolor wash */}
      <svg
        className="absolute -left-32 top-1/3 w-[500px] h-[500px] opacity-15 pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <ellipse
            key={deg}
            cx="150"
            cy="80"
            rx="45"
            ry="85"
            fill={i % 2 === 0 ? '#F5EDD8' : '#8B1A2C'}
            opacity={0.6}
            transform={`rotate(${deg} 150 150)`}
          />
        ))}
      </svg>
      <svg
        className="absolute right-0 bottom-0 w-[420px] h-[420px] opacity-10 pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[30, 102, 174, 246, 318].map((deg, i) => (
          <ellipse
            key={deg}
            cx="150"
            cy="80"
            rx="42"
            ry="80"
            fill={i % 2 === 0 ? '#8B1A2C' : '#F5EDD8'}
            opacity={0.7}
            transform={`rotate(${deg} 150 150)`}
          />
        ))}
      </svg>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-px" style={{ backgroundColor: '#8B1A2C' }} />
            <span className="font-body text-xs uppercase tracking-[0.25em]" style={{ color: '#8B1A2C' }}>
              Overheard, neat
            </span>
            <div className="w-10 h-px" style={{ backgroundColor: '#8B1A2C' }} />
          </div>
          <h2
            className="font-display leading-[0.95]"
            style={{
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              color: '#2C1810',
              fontWeight: 500,
            }}
          >
            What people <span style={{ fontStyle: 'italic', color: '#8B1A2C' }}>actually</span> say.
          </h2>
        </div>

        {/* Quote grid - asymmetric, masonry-ish */}
        <div
          ref={gridRef}
          className="stagger-children grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 auto-rows-min"
        >
          {quotes.map((q, i) => (
            <QuoteCard key={q.text} quote={q} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteCard({ quote, index }: { quote: Quote; index: number }) {
  // Asymmetric span pattern
  const spans = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-6',
    'md:col-span-6',
  ];

  const sizeClass = {
    sm: 'clamp(1.4rem, 2.5vw, 1.9rem)',
    md: 'clamp(1.8rem, 3.2vw, 2.4rem)',
    lg: 'clamp(2.2rem, 4vw, 3.2rem)',
  }[quote.size ?? 'md'];

  // Alternate background tints
  const tints = [
    'rgba(245,237,216,0.92)',
    'rgba(245,237,216,0.85)',
    'rgba(196,96,59,0.18)',
    'rgba(245,237,216,0.88)',
    'rgba(139,26,44,0.08)',
    'rgba(245,237,216,0.9)',
  ];

  return (
    <figure
      className={`${spans[index % spans.length]} relative p-8 md:p-10 grain-overlay transition-transform duration-300 hover:-translate-y-1`}
      style={{
        backgroundColor: tints[index % tints.length],
        border: '1px solid rgba(44,24,16,0.12)',
        borderRadius: 4,
        boxShadow: '4px 4px 0 rgba(44,24,16,0.12)',
      }}
    >
      {/* Decorative oversized quote glyph */}
      <span
        className="font-display absolute leading-none select-none pointer-events-none"
        style={{
          top: -8,
          left: 14,
          fontSize: 'clamp(5rem, 9vw, 8rem)',
          color: '#8B1A2C',
          opacity: 0.18,
          fontStyle: 'italic',
        }}
        aria-hidden
      >
        “
      </span>

      <blockquote
        className="font-display italic leading-[1.15] relative"
        style={{
          fontSize: sizeClass,
          color: '#2C1810',
          fontWeight: 500,
        }}
      >
        {quote.text}
      </blockquote>

      <figcaption className="font-body text-xs uppercase tracking-[0.18em] mt-5 flex items-center gap-2" style={{ color: '#8B1A2C' }}>
        <span className="w-6 h-px" style={{ backgroundColor: '#8B1A2C', opacity: 0.5 }} />
        {quote.attribution}
      </figcaption>
    </figure>
  );
}
