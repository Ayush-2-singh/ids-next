export type Vertical = {
  slug: string;
  name: string;
  blurb: string;
  products: { name: string; href: string }[];
};

export type Stat = { value: string; label: string; note?: string };

export type Insight = {
  title: string;
  href: string;
  author: string;
  date: string;
  excerpt: string;
};

export const verticals: Vertical[] = [
  {
    slug: 'hotels',
    name: 'Hotels',
    blurb: 'Front office, property management and the back-office modules that keep a multi-property group consistent.',
    products: [
      { name: 'FX Front Office', href: '/products/fx-front-office' },
      { name: 'FX Front Desk', href: '/products/fx-front-desk' },
      { name: 'FortuneNext PMS', href: '/products/fortunenext' },
      { name: 'FortuneNext 9.0 modules', href: '/products/fortunenext/modules' },
    ],
  },
  {
    slug: 'restaurants',
    name: 'Restaurants',
    blurb: 'Point of sale, kitchen display, table booking and the costing that ties them to the kitchen.',
    products: [
      { name: 'FX POS', href: '/products/fx-pos' },
      { name: 'FX POS Ultra', href: '/products/fx-pos-ultra' },
      { name: 'Kitchen Display System', href: '/restaurants/fx-kitchen-display-system' },
      { name: 'FX Book Your Table', href: '/products/fx-book-your-table' },
    ],
  },
  {
    slug: 'wellness',
    name: 'Wellness',
    blurb: 'Spa, club and membership operations with scheduling, billing and member self-service.',
    products: [
      { name: 'FX Spa', href: '/products/fx-spa' },
      { name: 'FX Club Management', href: '/products/fx-club-management' },
      { name: 'FX Club App', href: '/products/fx-club-app' },
      { name: 'Membership Management', href: '/products/membership' },
    ],
  },
  {
    slug: 'banquets',
    name: 'Banquets & Leisure',
    blurb: 'Sales and catering, venue booking and the leisure side of a property in one system.',
    products: [
      { name: 'FX Sales and Catering', href: '/products/fx-sales-and-catering' },
      { name: 'Banquet Booking', href: '/banquet-booking' },
      { name: 'FX CRS', href: '/products/fx-crs' },
      { name: 'Leisure Solution', href: '/leisure' },
    ],
  },
];

export const stats: Stat[] = [
  { value: '220+', label: 'Hotel chains' },
  { value: '300,000+', label: 'Rooms' },
  { value: '25,000+', label: 'POS outlets' },
  { value: '6,500+', label: 'Banquet venues' },
  { value: '300+', label: 'Wellness operations' },
  { value: '97%', label: 'Customer retention' },
];

export const differentiators = [
  {
    title: 'Cloud-native and mobile-first',
    body: 'One platform from independent properties to groups, without a server in the back office.',
  },
  {
    title: 'Full-stack or module by module',
    body: 'Start with front office or POS and add finance, materials and payroll as the property grows.',
  },
  {
    title: 'Front and back of house',
    body: 'Guest-facing operations and the accounting, purchasing and HR work behind them share one record.',
  },
  {
    title: 'Real-time operating data',
    body: 'Occupancy, covers and consumption reported as they happen, not the morning after.',
  },
  {
    title: 'In-app support',
    body: 'Raise and follow a case without leaving the screen you are working in.',
  },
  {
    title: 'Built for many properties',
    body: 'Central rates, central procurement and consolidated reporting across a portfolio.',
  },
];

export const supportPoints = [
  'Multi-geography support across time zones, in 30 languages',
  '89% of cases closed within SLA',
  'Live chat, in-app agents, email and telephone',
  '15-minute SOS response with automatic callback',
  'Self-service portal for cases and history',
  'Disaster recovery sites in India and Sri Lanka',
];

export const testimonials = [
  {
    quote:
      'Rolling the property management system out across the group took weeks, not quarters, and the reporting is the same everywhere.',
    name: 'Group IT lead',
    property: 'Multi-property hotel group, South Asia',
  },
  {
    quote:
      'The front desk team stopped keeping a parallel spreadsheet for housekeeping status. That alone paid for the migration.',
    name: 'Front office manager',
    property: 'Resort, Indian Ocean',
  },
  {
    quote:
      'Banquet enquiries, costing and the event order finally sit in one place, so sales and the kitchen quote from the same numbers.',
    name: 'Director of sales',
    property: 'Convention hotel, Middle East',
  },
];

export const insights: Insight[] = [
  {
    title: 'Hospitality supply chain management: technology and best practices',
    href: '/insights/supply-chain',
    author: 'Editorial team',
    date: 'Nov 2026',
    excerpt: 'Where purchasing, receiving and consumption leak margin, and what to instrument first.',
  },
  {
    title: 'The technology guide for holiday hospitality',
    href: '/insights/holiday-hospitality',
    author: 'Editorial team',
    date: 'Nov 2026',
    excerpt: 'Peak-season booking, staffing and guest messaging without adding headcount.',
  },
  {
    title: 'Hospitality workforce management: strategies and digital solutions',
    href: '/insights/workforce',
    author: 'Editorial team',
    date: 'Oct 2026',
    excerpt: 'Scheduling, attendance and payroll for properties that run shifts around the clock.',
  },
];
