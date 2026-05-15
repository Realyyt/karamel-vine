import { useScrollReveal } from '../hooks/useScrollReveal';

const pillars = [
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        {/* Hibiscus flower */}
        <ellipse cx="32" cy="16" rx="9" ry="14" fill="#8B1A2C" opacity="0.9" />
        <ellipse cx="32" cy="16" rx="9" ry="14" fill="#A82438" opacity="0.8" transform="rotate(72 32 32)" />
        <ellipse cx="32" cy="16" rx="9" ry="14" fill="#8B1A2C" opacity="0.85" transform="rotate(144 32 32)" />
        <ellipse cx="32" cy="16" rx="9" ry="14" fill="#C4603B" opacity="0.7" transform="rotate(216 32 32)" />
        <ellipse cx="32" cy="16" rx="9" ry="14" fill="#8B1A2C" opacity="0.8" transform="rotate(288 32 32)" />
        <circle cx="32" cy="32" r="8" fill="#C97A2A" />
        <circle cx="32" cy="32" r="4" fill="#F5EDD8" />
      </svg>
    ),
    title: 'Fresh Hibiscus',
    desc: 'Dried hibiscus calyces sourced and brewed fresh — never from concentrate or powder.',
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        {/* Pineapple slice */}
        <circle cx="32" cy="32" r="22" fill="#C97A2A" opacity="0.8" />
        <circle cx="32" cy="32" r="16" fill="#E8943A" opacity="0.6" />
        {/* Pattern lines */}
        <line x1="32" y1="10" x2="32" y2="54" stroke="#F5EDD8" strokeWidth="1" opacity="0.5" />
        <line x1="10" y1="32" x2="54" y2="32" stroke="#F5EDD8" strokeWidth="1" opacity="0.5" />
        <line x1="16" y1="16" x2="48" y2="48" stroke="#F5EDD8" strokeWidth="1" opacity="0.3" />
        <line x1="48" y1="16" x2="16" y2="48" stroke="#F5EDD8" strokeWidth="1" opacity="0.3" />
        {/* Leaves top */}
        <path d="M28 8 Q32 2 36 8 Q32 6 28 8Z" fill="#2E5930" opacity="0.9" />
        <path d="M24 10 Q26 3 30 8 Q27 7 24 10Z" fill="#2E5930" opacity="0.7" />
        <path d="M34 8 Q38 3 40 10 Q37 7 34 8Z" fill="#2E5930" opacity="0.7" />
      </svg>
    ),
    title: 'Natural Fruits',
    desc: 'Real pineapple, tamarind, ginger, and more. No flavour concentrates. No exceptions.',
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
        {/* Shield with X */}
        <path d="M32 6 L52 14 L52 34 Q52 50 32 58 Q12 50 12 34 L12 14 Z" fill="#2E5930" opacity="0.15" stroke="#2E5930" strokeWidth="2" />
        <path d="M32 6 L52 14 L52 34 Q52 50 32 58 Q12 50 12 34 L12 14 Z" fill="#2E5930" opacity="0.08" />
        {/* Bold X */}
        <path d="M22 22 L42 42 M42 22 L22 42" stroke="#8B1A2C" strokeWidth="4" strokeLinecap="round" />
        {/* Small bottle/flask icon inside */}
        <circle cx="32" cy="32" r="6" fill="rgba(139,26,44,0.1)" stroke="#8B1A2C" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    ),
    title: 'Zero Additives',
    desc: 'No preservatives. No artificial colours. No fillers. Read the label — you\'ll know every word on it.',
  },
];

export default function TrustBar() {
  const ref = useScrollReveal<HTMLElement>();
  const cardsRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className="reveal grain-overlay py-20 md:py-28 px-6 md:px-16"
      style={{ backgroundColor: '#F5EDD8' }}
    >
      {/* Belief statement */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p
          className="font-display leading-tight"
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            color: '#2C1810',
            fontWeight: 500,
          }}
        >
          "What goes in your glass goes into your body.
          <span style={{ color: '#8B1A2C', fontStyle: 'italic' }}> We take that seriously.</span>"
        </p>
        <div className="mt-6 mx-auto w-16 h-px" style={{ backgroundColor: '#C97A2A' }} />
      </div>

      {/* Three pillars */}
      <div
        ref={cardsRef}
        className="stagger-children max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {pillars.map((p) => (
          <div
            key={p.title}
            className="stamp-card flex flex-col items-center text-center p-8 gap-5 transition-transform duration-300 hover:-translate-y-1"
            style={{
              borderColor: 'rgba(139,26,44,0.25)',
              color: '#2C1810',
              backgroundColor: '#EDE0C4',
            }}
          >
            <div
              className="w-20 h-20 flex items-center justify-center rounded-sm"
              style={{
                backgroundColor: '#F5EDD8',
                border: '1.5px solid rgba(139,26,44,0.15)',
              }}
            >
              {p.icon}
            </div>
            <div>
              <h3
                className="font-display text-2xl font-semibold mb-2"
                style={{ color: '#8B1A2C' }}
              >
                {p.title}
              </h3>
              <p className="font-body text-sm leading-relaxed" style={{ color: '#5C3D2E', opacity: 0.85 }}>
                {p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
