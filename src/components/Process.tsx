import { useScrollReveal } from '../hooks/useScrollReveal';

const steps = [
  {
    n: '01',
    title: 'Fresh Hibiscus',
    desc: 'Whole dried calyces, sun-cured\nand rinsed by hand each morning.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <ellipse
            key={deg}
            cx="24"
            cy="14"
            rx="6"
            ry="10"
            fill={i % 2 === 0 ? '#F5EDD8' : '#C4603B'}
            opacity={0.9 - i * 0.05}
            transform={`rotate(${deg} 24 24)`}
          />
        ))}
        <circle cx="24" cy="24" r="5" fill="#C97A2A" />
        <circle cx="24" cy="24" r="2.5" fill="#F5EDD8" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Slow Brew',
    desc: 'Steeped low and patient.\nNo machines, no shortcuts.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        {/* Pot */}
        <path d="M10 22 L38 22 L34 40 Q34 42 32 42 L16 42 Q14 42 14 40 Z" fill="#C4603B" />
        <ellipse cx="24" cy="22" rx="14" ry="3" fill="#F5EDD8" opacity="0.4" />
        <ellipse cx="24" cy="22" rx="14" ry="3" fill="none" stroke="#F5EDD8" strokeWidth="1" />
        {/* Steam */}
        <path d="M18 18 Q16 12 19 8" stroke="#F5EDD8" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M24 16 Q23 10 25 6" stroke="#F5EDD8" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8" />
        <path d="M30 18 Q32 12 29 8" stroke="#F5EDD8" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7" />
        {/* Handles */}
        <path d="M10 26 Q6 26 6 30 Q6 32 10 32" stroke="#C4603B" strokeWidth="2" fill="none" />
        <path d="M38 26 Q42 26 42 30 Q42 32 38 32" stroke="#C4603B" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Real Fruits Added',
    desc: 'Pineapple, ginger, tamarind, dates —\nstirred in slow, by the bowlful.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        {/* Pineapple slice */}
        <circle cx="24" cy="26" r="14" fill="#E8943A" />
        <circle cx="24" cy="26" r="10" fill="#C97A2A" opacity="0.7" />
        <line x1="24" y1="14" x2="24" y2="38" stroke="#F5EDD8" strokeWidth="1" opacity="0.6" />
        <line x1="12" y1="26" x2="36" y2="26" stroke="#F5EDD8" strokeWidth="1" opacity="0.6" />
        <line x1="16" y1="18" x2="32" y2="34" stroke="#F5EDD8" strokeWidth="1" opacity="0.4" />
        <line x1="32" y1="18" x2="16" y2="34" stroke="#F5EDD8" strokeWidth="1" opacity="0.4" />
        {/* Leaves */}
        <path d="M20 10 Q24 4 28 10 Q26 8 24 8 Q22 8 20 10Z" fill="#F5EDD8" />
        <path d="M16 12 Q20 6 22 11" fill="#F5EDD8" opacity="0.7" />
        <path d="M32 12 Q28 6 26 11" fill="#F5EDD8" opacity="0.7" />
      </svg>
    ),
  },
  {
    n: '04',
    title: 'Sealed Fresh',
    desc: 'Bottled cold, sealed same-day.\nNo preservatives. Drink it soon.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        {/* Bottle */}
        <path d="M19 6 L19 12 L17 16 L17 40 Q17 43 24 43 Q31 43 31 40 L31 16 L29 12 L29 6 Z" fill="#F5EDD8" opacity="0.2" stroke="#F5EDD8" strokeWidth="1.2" />
        {/* Cap */}
        <rect x="18" y="4" width="12" height="4" fill="#C97A2A" />
        {/* Liquid inside */}
        <path d="M17 20 L17 40 Q17 43 24 43 Q31 43 31 40 L31 20 Z" fill="#8B1A2C" opacity="0.9" />
        {/* Seal check */}
        <circle cx="24" cy="28" r="6" fill="#2E5930" />
        <path d="M20 28 L23 31 L28 25" stroke="#F5EDD8" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Process() {
  const ref = useScrollReveal<HTMLElement>();
  const stepsRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      ref={ref}
      id="process"
      className="reveal grain-overlay grain-strong relative py-24 md:py-32 px-6 md:px-16 overflow-hidden"
      style={{ backgroundColor: '#2E5930' }}
    >
      {/* Subtle background hibiscus */}
      <svg
        className="absolute -right-32 -top-32 w-[600px] h-[600px] opacity-[0.06] pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="150" cy="80" rx="50" ry="95" fill="#F5EDD8" transform={`rotate(${deg} 150 150)`} />
        ))}
      </svg>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-10 h-px" style={{ backgroundColor: '#C97A2A' }} />
            <span className="font-body text-xs uppercase tracking-[0.25em]" style={{ color: '#C97A2A' }}>
              Our process
            </span>
            <div className="w-10 h-px" style={{ backgroundColor: '#C97A2A' }} />
          </div>
          <h2
            className="font-display leading-[0.95]"
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              color: '#F5EDD8',
              fontWeight: 500,
            }}
          >
            Made the <span style={{ fontStyle: 'italic', color: '#C97A2A' }}>honest</span> way.
          </h2>
          <p className="font-body mt-6 text-base md:text-lg leading-relaxed" style={{ color: 'rgba(245,237,216,0.75)' }}>
            Same way our grandmothers did it. Just with cleaner bottles.
          </p>
        </div>

        {/* Timeline */}
        <div
          ref={stepsRef}
          className="stagger-children relative grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-4"
        >
          {steps.map((s, i) => (
            <div key={s.n} className="relative flex flex-col items-center text-center px-2">
              {/* Hand-drawn arrow connector (desktop only, between steps) */}
              {i < steps.length - 1 && (
                <svg
                  className="absolute hidden md:block"
                  style={{ top: 36, left: '70%', width: '60%', height: 30, color: '#C97A2A' }}
                  viewBox="0 0 100 30"
                  fill="none"
                >
                  <path
                    d="M2 15 Q 30 4 50 15 T 92 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                  <path d="M88 10 L94 15 L88 20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
                </svg>
              )}

              {/* Number stamp */}
              <div
                className="font-display text-sm mb-3 px-3 py-1"
                style={{
                  color: '#C97A2A',
                  border: '1px solid rgba(201,122,42,0.5)',
                  borderRadius: 2,
                  letterSpacing: '0.2em',
                }}
              >
                {s.n}
              </div>

              {/* Icon tile */}
              <div
                className="w-20 h-20 flex items-center justify-center mb-5"
                style={{
                  backgroundColor: 'rgba(245,237,216,0.08)',
                  border: '1.5px solid rgba(245,237,216,0.25)',
                  borderRadius: 3,
                  boxShadow: '3px 3px 0 rgba(0,0,0,0.2)',
                }}
              >
                {s.icon}
              </div>

              <h3 className="font-display text-2xl md:text-3xl mb-3" style={{ color: '#F5EDD8', fontWeight: 500 }}>
                {s.title}
              </h3>
              <p className="font-body text-sm leading-relaxed whitespace-pre-line" style={{ color: 'rgba(245,237,216,0.7)' }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <div className="mt-20 md:mt-28 max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: 'rgba(245,237,216,0.4)' }} />
            <span className="font-display italic text-3xl md:text-4xl" style={{ color: '#C97A2A' }}>
              ❝
            </span>
            <div className="w-12 h-px" style={{ backgroundColor: 'rgba(245,237,216,0.4)' }} />
          </div>
          <p
            className="font-display italic leading-tight"
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              color: '#F5EDD8',
              fontWeight: 400,
            }}
          >
            No shortcuts. No substitutes. <br className="hidden md:block" />
            <span style={{ color: '#C97A2A' }}>Just real.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
