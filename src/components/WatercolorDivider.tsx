type Props = {
  from: string;
  to: string;
  flip?: boolean;
};

export default function WatercolorDivider({ from, to, flip = false }: Props) {
  return (
    <div
      className="relative w-full overflow-hidden pointer-events-none"
      style={{ height: 80, backgroundColor: flip ? to : from }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{ transform: flip ? 'scaleY(-1)' : undefined }}
      >
        <defs>
          <filter id={`wc-${from.replace('#', '')}-${to.replace('#', '')}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.04" numOctaves="2" seed="3" />
            <feDisplacementMap in="SourceGraphic" scale="20" />
          </filter>
        </defs>
        <path
          d="M0 40 Q 180 10 360 35 T 720 30 T 1080 38 T 1440 28 L1440 80 L0 80 Z"
          fill={flip ? from : to}
          opacity="0.95"
          filter={`url(#wc-${from.replace('#', '')}-${to.replace('#', '')})`}
        />
        <path
          d="M0 55 Q 180 30 360 50 T 720 45 T 1080 55 T 1440 48 L1440 80 L0 80 Z"
          fill={flip ? from : to}
        />
      </svg>
    </div>
  );
}
