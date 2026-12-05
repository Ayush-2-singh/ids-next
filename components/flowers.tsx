type Bloom = {
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  petals?: number;
  leaves?: boolean;
};

type FlowerProps = Bloom;

function Flower({ x, y, scale = 1, rotation = 0, petals = 5, leaves = false }: FlowerProps) {
  const angles = Array.from({ length: petals }, (_, index) => (360 / petals) * index);

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      {leaves && (
        <>
          <path d="M0 26 C 3 52, 2 84, 1 110" />
          <path d="M2 64 C -24 68, -38 86, -36 106 C -14 100, 0 84, 2 64" />
          <path d="M1 88 C 24 92, 36 108, 34 126 C 15 120, 2 108, 1 88" />
        </>
      )}
      {angles.map((angle) => (
        <ellipse key={angle} cx="0" cy="-20" rx="9.5" ry="20" transform={`rotate(${angle})`} />
      ))}
      <circle cx="0" cy="0" r="6.5" />
      <circle cx="0" cy="0" r="1.6" />
    </g>
  );
}

const heroBlooms: Bloom[] = [
  { x: 92, y: 690, scale: 2.2, rotation: -12, leaves: true },
  { x: 252, y: 792, scale: 1.2, rotation: 18, petals: 4 },
  { x: 1328, y: 110, scale: 1.7, rotation: 8, leaves: true },
  { x: 1402, y: 312, scale: 1, rotation: 0 },
  { x: 1174, y: 58, scale: 0.8, rotation: 22 },
  { x: 726, y: 36, scale: 0.9, rotation: -6 },
  { x: 424, y: 62, scale: 0.6, rotation: 30, petals: 4 },
  { x: 58, y: 176, scale: 0.72, rotation: 12 },
  { x: 522, y: 764, scale: 0.55, rotation: 0, petals: 6 },
  { x: 986, y: 706, scale: 0.64, rotation: -20 },
];

const lightBlooms: Bloom[] = [
  { x: 1320, y: 78, scale: 1.3, rotation: 14, leaves: true },
  { x: 1424, y: 372, scale: 1, rotation: 0 },
  { x: 1176, y: 556, scale: 0.78, rotation: -10 },
  { x: 58, y: 542, scale: 0.86, rotation: 18, petals: 6 },
  { x: -18, y: 86, scale: 0.68, rotation: 4 },
];

export function FlowerBackdrop({
  variant = 'dark',
  className = '',
}: {
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const isDark = variant === 'dark';
  const blooms = isDark ? heroBlooms : lightBlooms;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
        stroke={isDark ? '#5eead4' : '#12507a'}
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={isDark ? 0.38 : 0.15}
      >
        {blooms.map((bloom, index) => (
          <Flower key={`${bloom.x}-${bloom.y}-${index}`} {...bloom} />
        ))}
      </svg>
    </div>
  );
}
