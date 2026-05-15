import { useScrollReveal } from '../hooks/useScrollReveal';

type Drink = {
  name: string;
  flavour: string;
  ingredients: string[];
  liquidTop: string;
  liquidBottom: string;
  textColor: string;
  bgColor: string;
  accentColor: string;
  featured?: boolean;
  pulp?: boolean;
  pulpColor?: string;
  pulpColorAlt?: string;
  petalColors: [string, string, string];
};

const drinks: Drink[] = [
  {
    name: 'Zobo',
    flavour: 'Brewed hibiscus, slow-steeped with pineapple, ginger & cloves.',
    ingredients: ['Hibiscus', 'Pineapple', 'Ginger', 'Cloves'],
    liquidTop: '#A82438',
    liquidBottom: '#5A0F1C',
    textColor: '#F5EDD8',
    bgColor: '#8B1A2C',
    accentColor: '#C97A2A',
    featured: true,
    petalColors: ['#C4603B', '#C97A2A', '#F5EDD8'],
  },
  {
    name: 'Zobo Sunrise',
    flavour: 'Zobo, met by sweet oranges and a curl of fresh pulp.',
    ingredients: ['Hibiscus', 'Sweet Orange', 'Orange Pulp', 'Clove'],
    liquidTop: '#E37526',
    liquidBottom: '#7A1424',
    textColor: '#2C1810',
    bgColor: '#E9C9A8',
    accentColor: '#8B1A2C',
    pulp: true,
    pulpColor: '#FFD68A',
    pulpColorAlt: '#F5C97A',
    petalColors: ['#E37526', '#C4603B', '#F5EDD8'],
  },
  {
    name: 'Tamarind Glow',
    flavour: 'Sun-ripe tamarind, a whisper of dates, finished with lime.',
    ingredients: ['Tamarind', 'Dates', 'Lime'],
    liquidTop: '#D4734E',
    liquidBottom: '#8B3A1F',
    textColor: '#2C1810',
    bgColor: '#EDE0C4',
    accentColor: '#8B1A2C',
    petalColors: ['#C4603B', '#C97A2A', '#8B1A2C'],
  },
  {
    name: 'Ginger & Honey',
    flavour: 'Hand-grated ginger root, raw wild honey, lemongrass tail.',
    ingredients: ['Ginger', 'Wild Honey', 'Lemongrass'],
    liquidTop: '#E8943A',
    liquidBottom: '#8B5018',
    textColor: '#2C1810',
    bgColor: '#F5EDD8',
    accentColor: '#8B1A2C',
    petalColors: ['#C97A2A', '#E8943A', '#2E5930'],
  },
  {
    name: 'Soursop Cream',
    flavour: 'Whole soursop pulp, a kiss of vanilla, a curl of coconut.',
    ingredients: ['Soursop', 'Vanilla', 'Coconut'],
    liquidTop: '#F5EDD8',
    liquidBottom: '#C9A86A',
    textColor: '#2C1810',
    bgColor: '#EDE0C4',
    accentColor: '#2E5930',
    pulp: true,
    pulpColor: '#FFFFFF',
    pulpColorAlt: '#F5EDD8',
    petalColors: ['#F5EDD8', '#C97A2A', '#2E5930'],
  },
];

export default function SignatureDrinks() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="range"
      className="reveal grain-overlay py-24 md:py-32 px-6 md:px-16"
      style={{ backgroundColor: '#F5EDD8' }}
    >
      {/* Section header */}
      <div className="max-w-6xl mx-auto mb-14 md:mb-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-px" style={{ backgroundColor: '#C97A2A' }} />
              <span className="font-body text-xs uppercase tracking-[0.25em]" style={{ color: '#C97A2A' }}>
                Bottled by hand
              </span>
            </div>
            <h2
              className="font-display leading-[0.95]"
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
                color: '#8B1A2C',
                fontWeight: 500,
              }}
            >
              The Range.
            </h2>
          </div>
          <p className="font-body max-w-sm text-base leading-relaxed" style={{ color: '#5C3D2E' }}>
            Five drinks. One promise — whole ingredients, brewed honestly, never from concentrate.
          </p>
        </div>
      </div>

      {/* Drinks grid */}
      <div className="max-w-6xl mx-auto">
        {/* Featured Zobo card */}
        <FeaturedZoboCard drink={drinks[0]} />

        {/* Other drinks: horizontal scroll on mobile, 2x2 grid on tablet, 4-up on desktop */}
        <div className="mt-8 -mx-6 md:mx-0 overflow-x-auto md:overflow-visible scrollbar-hidden">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 md:px-0 pb-2 md:pb-0">
            {drinks.slice(1).map((d) => (
              <DrinkCard key={d.name} drink={d} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedZoboCard({ drink }: { drink: Drink }) {
  return (
    <article
      className="drink-card relative overflow-hidden grain-overlay"
      style={{
        backgroundColor: drink.bgColor,
        borderRadius: 4,
        boxShadow: '6px 6px 0 rgba(44,24,16,0.18)',
        border: '1px solid rgba(245,237,216,0.18)',
      }}
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--y', `${e.clientY - rect.top}px`);
      }}
    >
      {/* Watercolor bloom backdrop */}
      <svg
        className="absolute -right-20 -top-20 w-[520px] h-[520px] opacity-25 pointer-events-none"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <ellipse
            key={deg}
            cx="150"
            cy="80"
            rx="48"
            ry="90"
            fill={i % 2 === 0 ? '#C4603B' : '#C97A2A'}
            opacity={0.5 - i * 0.05}
            transform={`rotate(${deg} 150 150)`}
          />
        ))}
        <circle cx="150" cy="150" r="30" fill="#C97A2A" opacity="0.8" />
        <circle cx="150" cy="150" r="14" fill="#F5EDD8" opacity="0.6" />
      </svg>

      <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8 p-8 md:p-12 items-center">
        {/* Left: copy */}
        <div className="md:col-span-3 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span
              className="font-body text-[10px] uppercase tracking-[0.3em] px-3 py-1"
              style={{
                color: '#F5EDD8',
                border: '1px solid rgba(245,237,216,0.4)',
                borderRadius: 2,
              }}
            >
              Flagship · est. brewed daily
            </span>
          </div>
          <h3
            className="font-display leading-[0.9]"
            style={{
              fontSize: 'clamp(3.5rem, 8vw, 7rem)',
              color: '#F5EDD8',
              fontWeight: 500,
            }}
          >
            Zobo.
            <span style={{ color: drink.accentColor, fontStyle: 'italic', display: 'block', fontSize: '0.5em', marginTop: '0.4em' }}>
              the original.
            </span>
          </h3>
          <p
            className="font-body text-lg leading-relaxed max-w-md"
            style={{ color: drink.textColor, opacity: 0.85 }}
          >
            {drink.flavour} Served deep, dark, and unmistakably alive.
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            {drink.ingredients.map((ing) => (
              <span
                key={ing}
                className="font-body text-xs px-3 py-1.5"
                style={{
                  color: drink.accentColor,
                  border: `1px solid ${drink.accentColor}`,
                  borderRadius: 2,
                  letterSpacing: '0.06em',
                  backgroundColor: 'rgba(201,122,42,0.08)',
                }}
              >
                {ing}
              </span>
            ))}
          </div>
        </div>

        {/* Right: liquid illustration */}
        <div className="md:col-span-2 flex justify-center items-center">
          <LiquidGlass drink={drink} large />
        </div>
      </div>
    </article>
  );
}

function DrinkCard({ drink }: { drink: Drink }) {
  return (
    <article
      className="drink-card relative overflow-hidden grain-overlay flex-shrink-0 w-[78vw] md:w-auto flex flex-col"
      style={{
        backgroundColor: drink.bgColor,
        borderRadius: 4,
        boxShadow: '4px 4px 0 rgba(44,24,16,0.15)',
        border: '1px solid rgba(139,26,44,0.15)',
        minHeight: 460,
      }}
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--y', `${e.clientY - rect.top}px`);
      }}
    >
      <div className="relative p-7 flex flex-col gap-4 flex-1">
        <div className="flex justify-center py-4">
          <LiquidGlass drink={drink} />
        </div>

        <h3
          className="font-display leading-[0.95]"
          style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.6rem)',
            color: drink.accentColor,
            fontWeight: 500,
          }}
        >
          {drink.name}.
        </h3>
        <p
          className="font-body text-sm leading-relaxed"
          style={{ color: drink.textColor, opacity: 0.8 }}
        >
          {drink.flavour}
        </p>

        <div className="mt-auto pt-4 flex flex-wrap gap-1.5" style={{ borderTop: `1px dashed ${drink.accentColor}44` }}>
          <span
            className="font-body text-[10px] uppercase tracking-[0.15em] mt-3 w-full"
            style={{ color: drink.accentColor, opacity: 0.75 }}
          >
            Made with
          </span>
          {drink.ingredients.map((ing) => (
            <span
              key={ing}
              className="font-body text-[11px] px-2 py-1"
              style={{
                color: drink.accentColor,
                border: `1px solid ${drink.accentColor}55`,
                borderRadius: 2,
              }}
            >
              {ing}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function LiquidGlass({ drink, large = false }: { drink: Drink; large?: boolean }) {
  const w = large ? 200 : 130;
  const h = large ? 280 : 200;
  const slug = drink.name.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 100 160" width={w} height={h} fill="none">
      <defs>
        <linearGradient id={`grad-${slug}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={drink.liquidTop} />
          <stop offset="100%" stopColor={drink.liquidBottom} />
        </linearGradient>
        <clipPath id={`clip-${slug}`}>
          <path d="M28 20 L28 130 Q28 145 50 145 Q72 145 72 130 L72 20 Z" />
        </clipPath>
      </defs>

      {/* Glass outline */}
      <path
        d="M28 20 L28 130 Q28 145 50 145 Q72 145 72 130 L72 20 Z"
        fill={drink.featured ? 'rgba(245,237,216,0.08)' : 'rgba(44,24,16,0.05)'}
        stroke={drink.featured ? 'rgba(245,237,216,0.45)' : 'rgba(44,24,16,0.3)'}
        strokeWidth="1.2"
      />

      {/* Liquid */}
      <path
        d="M28 50 L28 130 Q28 145 50 145 Q72 145 72 130 L72 50 Z"
        fill={`url(#grad-${slug})`}
        clipPath={`url(#clip-${slug})`}
      />

      {/* Surface ripple */}
      <ellipse cx="50" cy="50" rx="22" ry="3" fill={drink.liquidTop} opacity="0.9" />
      <ellipse cx="50" cy="49" rx="18" ry="1.5" fill={drink.petalColors[2]} opacity="0.5" />

      {/* Glass highlight */}
      <path d="M32 35 L32 120" stroke="rgba(245,237,216,0.4)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Pulp specks — only for drinks that actually contain pulp */}
      {drink.pulp && (
        <g clipPath={`url(#clip-${slug})`}>
          <ellipse cx="40" cy="70" rx="1.6" ry="0.8" fill={drink.pulpColorAlt ?? '#F5C97A'} opacity="0.85" transform="rotate(20 40 70)" />
          <ellipse cx="56" cy="85" rx="2" ry="1" fill={drink.pulpColor ?? '#FFD68A'} opacity="0.9" transform="rotate(-15 56 85)" />
          <ellipse cx="48" cy="95" rx="1.4" ry="0.7" fill={drink.pulpColorAlt ?? '#F5C97A'} opacity="0.8" transform="rotate(40 48 95)" />
          <ellipse cx="62" cy="110" rx="1.8" ry="0.9" fill={drink.pulpColor ?? '#FFD68A'} opacity="0.85" transform="rotate(-25 62 110)" />
          <ellipse cx="38" cy="118" rx="1.5" ry="0.8" fill={drink.pulpColorAlt ?? '#F5C97A'} opacity="0.75" transform="rotate(10 38 118)" />
          <ellipse cx="54" cy="128" rx="1.6" ry="0.8" fill={drink.pulpColor ?? '#FFD68A'} opacity="0.8" transform="rotate(-35 54 128)" />
          <ellipse cx="45" cy="138" rx="1.3" ry="0.7" fill={drink.pulpColorAlt ?? '#F5C97A'} opacity="0.7" transform="rotate(15 45 138)" />
        </g>
      )}

      {/* Floating hibiscus petal on rim */}
      <g transform="translate(72, 22) rotate(25)">
        {[0, 72, 144, 216, 288].map((deg, i) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5"
            rx="3"
            ry="5"
            fill={drink.petalColors[i % 3]}
            opacity={0.85 - i * 0.08}
            transform={`rotate(${deg} 0 0)`}
          />
        ))}
        <circle cx="0" cy="0" r="1.5" fill="#F5EDD8" opacity="0.9" />
      </g>
    </svg>
  );
}
