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

export type Product = {
  slug: string;
  name: string;
  vertical: string;
  tagline: string;
  summary: string;
  bullets: string[];
  workflow: { title: string; body: string }[];
};

export type Solution = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  summary: string;
  points: { title: string; body: string }[];
  stats: { value: string; label: string }[];
  productSlugs: string[];
  quote: { text: string; name: string; property: string };
};

export const products: Product[] = [
  {
    slug: 'fx-front-office',
    name: 'FX Front Office',
    vertical: 'Hotels',
    tagline: 'The front desk, without the parallel spreadsheet.',
    summary:
      'Reservations, arrivals, departures, room assignment and folios on one screen, with the night audit and management reports built in.',
    bullets: [
      'Arrivals, departures and in-house lists that stay in sync with housekeeping',
      'Split folios, city ledger, deposits and multi-currency payments',
      'Night audit with business-date control and automatic room posting',
    ],
    workflow: [
      { title: 'Before arrival', body: 'Pre-register, assign rooms, take deposits and queue the registration card.' },
      { title: 'At the desk', body: 'Check in from the reservation, verify ID, issue keys and post the first night.' },
      { title: 'At departure', body: 'Settle the folio, email the invoice and release the room to housekeeping.' },
    ],
  },
  {
    slug: 'fx-front-desk',
    name: 'FX Front Desk',
    vertical: 'Hotels',
    tagline: 'A faster desk for properties that run on walk-ins.',
    summary:
      'A streamlined front-desk workspace for smaller properties: quick booking, walk-in handling, room moves and cashiering without the full back office.',
    bullets: [
      'One-screen booking for walk-ins with live availability',
      'Room moves and upgrades with rate and folio carry-over',
      'Shift cashiering with opening and closing floats',
    ],
    workflow: [
      { title: 'Quote', body: 'Live availability and the best available rate for the dates asked.' },
      { title: 'Book', body: 'Capture the profile, take payment and assign a clean room.' },
      { title: 'Hand over', body: 'Print or send the registration card and key instructions.' },
    ],
  },
  {
    slug: 'fortunenext',
    name: 'FortuneNext PMS',
    vertical: 'Hotels',
    tagline: 'The property management core for full-service hotels.',
    summary:
      'A complete property management system for hotels and resorts: reservations, front office, billing, housekeeping, rates, night audit and reporting.',
    bullets: [
      'Reservation calendar with group blocks and allotments',
      'Rate plans, packages and yield restrictions in one place',
      'Owner and management reporting from the same ledger',
    ],
    workflow: [
      { title: 'Sell', body: 'Publish rates and restrictions to channels and the booking engine.' },
      { title: 'Operate', body: 'Run the desk, housekeeping and outlets against one guest record.' },
      { title: 'Close', body: 'Night audit, trial balance, daily flash and month-end export.' },
    ],
  },
  {
    slug: 'fortunenext/modules',
    name: 'FortuneNext modules',
    vertical: 'Hotels',
    tagline: 'Add the back office when the property is ready.',
    summary:
      'Finance, materials, procurement, payroll, membership and report builder modules that share the PMS ledger instead of importing from it.',
    bullets: [
      'Accounts receivable, accounts payable and general ledger',
      'Stores, recipes, requisitions and purchase orders',
      'Payroll, attendance and statutory reports',
    ],
    workflow: [
      { title: 'Consume', body: 'Outlet and store issues post to the guest or the department.' },
      { title: 'Reconcile', body: 'AP, AR and stock ledgers agree with the PMS trial balance.' },
      { title: 'Report', body: 'Departmental P&L and cost reports without a spreadsheet export.' },
    ],
  },
  {
    slug: 'fx-pos',
    name: 'FX POS',
    vertical: 'Restaurants',
    tagline: 'Restaurant billing that knows the room number.',
    summary:
      'A touch point of sale for restaurants, bars and room service with table plans, courses, splits and direct posting to the guest folio.',
    bullets: [
      'Table and course management with fire and hold',
      'Split bills, transfers and room charge',
      'Outlet-wise sales, discount and tax reports',
    ],
    workflow: [
      { title: 'Seat', body: 'Open a table, attach the guest or leave it walk-in.' },
      { title: 'Serve', body: 'Fire courses to the kitchen display and track ready items.' },
      { title: 'Settle', body: 'Split, discount with approval, or post to the room folio.' },
    ],
  },
  {
    slug: 'fx-pos-ultra',
    name: 'FX POS Ultra',
    vertical: 'Restaurants',
    tagline: 'For multi-outlet operations and high-volume kitchens.',
    summary:
      'The advanced POS for hotel groups and restaurant chains: central menus, outlet-level pricing, kitchen display and consolidated revenue reporting.',
    bullets: [
      'Central menu and price management across outlets',
      'Kitchen display with station routing and prep timers',
      'Consolidated covers, discount and comp reporting',
    ],
    workflow: [
      { title: 'Configure', body: 'Publish menus and prices centrally to every outlet.' },
      { title: 'Dispatch', body: 'Route items to the right station and course.' },
      { title: 'Compare', body: 'Rank outlets by covers, average check and contribution.' },
    ],
  },
  {
    slug: 'fx-kitchen-display-system',
    name: 'Kitchen Display System',
    vertical: 'Restaurants',
    tagline: 'Tickets the kitchen can actually read at a glance.',
    summary:
      'Replace printed tickets with station screens that show course, covers, modifiers and elapsed time, and mark items away as they leave the pass.',
    bullets: [
      'Station-wise routing with colour-coded ageing',
      'Item-level away and bump control',
      'Prep-time and ticket-time reporting',
    ],
    workflow: [
      { title: 'Receive', body: 'Orders land on the station screen the moment they are fired.' },
      { title: 'Cook', body: 'Ageing colour flags tickets that are running late.' },
      { title: 'Pass', body: 'Bump items away and the floor sees the course is ready.' },
    ],
  },
  {
    slug: 'fx-book-your-table',
    name: 'FX Book Your Table',
    vertical: 'Restaurants',
    tagline: 'Reservations for the dining room, not a notebook.',
    summary:
      'Table reservations with covers, turn times, deposits and guest history, available to the host stand and to guests on the hotel website.',
    bullets: [
      'Floor plan with turn time and seating preferences',
      'Deposits for high-demand slots',
      'Guest history, allergies and visit count',
    ],
    workflow: [
      { title: 'Enquire', body: 'Guests book from the website or the host adds a walk-in.' },
      { title: 'Confirm', body: 'Deposit, occasion and preferences are captured on the booking.' },
      { title: 'Seat', body: 'The host seats from the plan and the table opens in POS.' },
    ],
  },
  {
    slug: 'fx-spa',
    name: 'FX Spa',
    vertical: 'Wellness',
    tagline: 'Scheduling, therapists and retail in one calendar.',
    summary:
      'Spa appointments, therapist rosters, treatment rooms, packages and retail billing, posted to the guest folio or paid at the desk.',
    bullets: [
      'Resource and therapist scheduling with conflict checks',
      'Packages, memberships and series redemption',
      'Retail stock and treatment room utilisation',
    ],
    workflow: [
      { title: 'Book', body: 'Match treatment, therapist and room against availability.' },
      { title: 'Treat', body: 'Therapist sees the day sheet, notes and preferences.' },
      { title: 'Bill', body: 'Post to the room, redeem a package or take payment.' },
    ],
  },
  {
    slug: 'fx-club-management',
    name: 'FX Club Management',
    vertical: 'Wellness',
    tagline: 'Members, subscriptions and facility access.',
    summary:
      'Club and membership operations: plans, billing cycles, access control, facility bookings and member statements.',
    bullets: [
      'Recurring membership billing with pause and freeze',
      'Facility and court booking with access rules',
      'Member statements, dues and ageing',
    ],
    workflow: [
      { title: 'Enrol', body: 'Pick a plan, capture KYC and set the billing cycle.' },
      { title: 'Access', body: 'Gate and front-desk checks validate the membership.' },
      { title: 'Collect', body: 'Recurring invoices, dues follow-up and receipts.' },
    ],
  },
  {
    slug: 'fx-club-app',
    name: 'FX Club App',
    vertical: 'Wellness',
    tagline: 'The club in the member’s pocket.',
    summary:
      'A branded member app for bookings, statements, class schedules and announcements, connected to the same club ledger.',
    bullets: [
      'Class and facility booking from the phone',
      'Digital membership card and statement',
      'Push announcements and offers',
    ],
    workflow: [
      { title: 'Sign in', body: 'Members see their plan, dues and upcoming bookings.' },
      { title: 'Book', body: 'Reserve a class or court within the plan rules.' },
      { title: 'Pay', body: 'Settle dues in the app and the club ledger updates.' },
    ],
  },
  {
    slug: 'membership',
    name: 'Membership Management',
    vertical: 'Wellness',
    tagline: 'One member record across spa, club and hotel.',
    summary:
      'Profiles, tiers, benefits, points and redemption shared by spa, club, restaurant and rooms so a member is recognised everywhere.',
    bullets: [
      'Tier benefits and earn/burn rules',
      'Points and wallet across outlets',
      'Member vs non-member revenue reporting',
    ],
    workflow: [
      { title: 'Recognise', body: 'Any outlet lookup shows tier and benefits.' },
      { title: 'Reward', body: 'Points accrue to one wallet across the property.' },
      { title: 'Redeem', body: 'Redemption rules are enforced at the point of sale.' },
    ],
  },
  {
    slug: 'fx-sales-and-catering',
    name: 'FX Sales and Catering',
    vertical: 'Banquets',
    tagline: 'From enquiry to event order without re-keying.',
    summary:
      'Manage banquet leads, proposals, venue availability, event orders and billing, with the kitchen and banquet team working from the same sheet.',
    bullets: [
      'Enquiry pipeline with follow-up tasks',
      'Venue and date availability with holds',
      'Banquet event orders, checklists and billing',
    ],
    workflow: [
      { title: 'Enquire', body: 'Capture the event brief, date and expected spend.' },
      { title: 'Propose', body: 'Check venue availability and issue a costing proposal.' },
      { title: 'Deliver', body: 'Event order drives setup, kitchen and final invoice.' },
    ],
  },
  {
    slug: 'banquet-booking',
    name: 'Banquet Booking',
    vertical: 'Banquets',
    tagline: 'A booking journey for event planners.',
    summary:
      'A public banquet enquiry and booking flow that checks venue availability, captures the brief and routes it to the sales team.',
    bullets: [
      'Venue and date search with capacity filters',
      'Menu and package selection',
      'Enquiry routed to the sales pipeline with SLA',
    ],
    workflow: [
      { title: 'Search', body: 'Planner filters venues by date, capacity and layout.' },
      { title: 'Select', body: 'Pick a package and add the event requirements.' },
      { title: 'Confirm', body: 'Sales receives a qualified enquiry with the hold request.' },
    ],
  },
  {
    slug: 'fx-crs',
    name: 'FX CRS',
    vertical: 'Banquets',
    tagline: 'One reservation desk for every property in the group.',
    summary:
      'A central reservations system with group availability, rate codes, corporate profiles and consolidated confirmation across the portfolio.',
    bullets: [
      'Cross-property availability and rate shopping',
      'Corporate and travel-agent profiles with negotiated rates',
      'Central confirmations, deposits and cancellation rules',
    ],
    workflow: [
      { title: 'Enquire', body: 'One search shows availability across the portfolio.' },
      { title: 'Offer', body: 'Apply negotiated rates and package rules.' },
      { title: 'Confirm', body: 'The booking lands in the right property with one reference.' },
    ],
  },
  {
    slug: 'leisure',
    name: 'Leisure Solution',
    vertical: 'Banquets',
    tagline: 'Packages for resorts, parks and attractions.',
    summary:
      'Sell multi-night packages with attractions, transfers, meals and activities as one price, and track the margin on each component.',
    bullets: [
      'Package builder with inclusion and margin',
      'Attraction and activity inventory',
      'Partner settlement and vouchers',
    ],
    workflow: [
      { title: 'Package', body: 'Bundle room, meals and activities into one sellable rate.' },
      { title: 'Sell', body: 'The booking engine and agents sell the package.' },
      { title: 'Settle', body: 'Partner vouchers and margins reconcile at month end.' },
    ],
  },
];

export type ProductSlug = (typeof products)[number]['slug'];

export const productBySlug = new Map(products.map((product) => [product.slug, product]));

export const verticals: Vertical[] = [
  {
    slug: 'hotels',
    name: 'Hotels',
    blurb:
      'Front office, property management and the back-office modules that keep a multi-property group consistent.',
    products: [
      { name: 'FX Front Office', href: '/products/fx-front-office' },
      { name: 'FX Front Desk', href: '/products/fx-front-desk' },
      { name: 'FortuneNext PMS', href: '/products/fortunenext' },
      { name: 'FortuneNext modules', href: '/products/fortunenext/modules' },
    ],
  },
  {
    slug: 'restaurants',
    name: 'Restaurants',
    blurb:
      'Point of sale, kitchen display, table booking and the costing that ties them to the kitchen.',
    products: [
      { name: 'FX POS', href: '/products/fx-pos' },
      { name: 'FX POS Ultra', href: '/products/fx-pos-ultra' },
      { name: 'Kitchen Display System', href: '/products/fx-kitchen-display-system' },
      { name: 'FX Book Your Table', href: '/products/fx-book-your-table' },
    ],
  },
  {
    slug: 'wellness',
    name: 'Wellness',
    blurb:
      'Spa, club and membership operations with scheduling, billing and member self-service.',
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
    blurb:
      'Sales and catering, venue booking and the leisure side of a property in one system.',
    products: [
      { name: 'FX Sales and Catering', href: '/products/fx-sales-and-catering' },
      { name: 'Banquet Booking', href: '/products/banquet-booking' },
      { name: 'FX CRS', href: '/products/fx-crs' },
      { name: 'Leisure Solution', href: '/products/leisure' },
    ],
  },
];

export const solutions: Solution[] = [
  {
    slug: 'hotels',
    name: 'Hotels',
    eyebrow: 'Hotels and resorts',
    headline: 'Run the desk, the rooms and the ledger from one property record.',
    summary:
      'Independent hotels, resorts and groups use the platform to sell rooms, run the front desk and close the day without stitching three systems together.',
    points: [
      {
        title: 'One reservation, one folio',
        body: 'Room, F&B, spa and banquet charges land on the same guest bill, whatever outlet raised them.',
      },
      {
        title: 'Housekeeping in step',
        body: 'Room status changes at the desk appear on the housekeeping board, and the other way round.',
      },
      {
        title: 'Rates that reach the market',
        body: 'Rate plans, restrictions and availability sync with channels and the direct booking engine.',
      },
      {
        title: 'A close that finishes',
        body: 'Night audit, trial balance and daily flash run on a controlled business date, not a hopeful one.',
      },
    ],
    stats: [
      { value: '84%', label: 'Occupancy in the demo week' },
      { value: '9 min', label: 'Median check-in time' },
      { value: '1 ledger', label: 'Rooms, F&B and spa' },
    ],
    productSlugs: ['fortunenext', 'fx-front-office', 'fortunenext/modules', 'fx-crs'],
    quote: {
      text: 'The front desk team stopped keeping a parallel spreadsheet for housekeeping status. That alone paid for the migration.',
      name: 'Front office manager',
      property: 'Resort, Indian Ocean',
    },
  },
  {
    slug: 'restaurants',
    name: 'Restaurants',
    eyebrow: 'Restaurants and bars',
    headline: 'Service that reaches the kitchen and the room bill.',
    summary:
      'Restaurant, bar and room-service operations on a POS that shares the guest record with the front desk and the recipe cost with the store.',
    points: [
      {
        title: 'Floor to kitchen',
        body: 'Orders route to the right station, with courses, modifiers and prep timers on screen.',
      },
      {
        title: 'Charge to the room',
        body: 'A table can settle to a folio without the captain walking to reception.',
      },
      {
        title: 'Menu engineering',
        body: 'Recipe costing shows the margin on each dish before it goes on the menu.',
      },
      {
        title: 'Multi-outlet control',
        body: 'Central menus and pricing, outlet-level reporting, one consolidated revenue number.',
      },
    ],
    stats: [
      { value: '1,284', label: 'Covers in the demo day' },
      { value: '₹ 1,540', label: 'Average check' },
      { value: '4', label: 'Outlets on one menu engine' },
    ],
    productSlugs: ['fx-pos', 'fx-pos-ultra', 'fx-kitchen-display-system', 'fx-book-your-table'],
    quote: {
      text: 'Kitchen tickets stopped disappearing. The display tells the pass what is ageing before the guest does.',
      name: 'F&B manager',
      property: 'City hotel, Bengaluru',
    },
  },
  {
    slug: 'wellness',
    name: 'Wellness',
    eyebrow: 'Spa and clubs',
    headline: 'Book the therapist, bill the member, keep the calendar honest.',
    summary:
      'Spa and club operators schedule resources, sell packages and bill memberships without a separate system for the front desk and the treatment room.',
    points: [
      {
        title: 'Resource-aware booking',
        body: 'Therapist, room and equipment availability are checked together, so double bookings stop.',
      },
      {
        title: 'Packages and series',
        body: 'Prepaid packages redeem against future appointments with the remaining balance visible.',
      },
      {
        title: 'Membership billing',
        body: 'Recurring dues, freezes and statements run on the same ledger as the spa revenue.',
      },
      {
        title: 'Member recognition',
        body: 'Tier and preferences follow the member into the spa, restaurant and hotel.',
      },
    ],
    stats: [
      { value: '72%', label: 'Therapist utilisation' },
      { value: '₹ 3,200', label: 'Average treatment value' },
      { value: '1 wallet', label: 'Spa, club and hotel' },
    ],
    productSlugs: ['fx-spa', 'fx-club-management', 'fx-club-app', 'membership'],
    quote: {
      text: 'Packages used to live in a book at reception. Now the therapist sees the balance and the guest sees the same number.',
      name: 'Spa director',
      property: 'Wellness resort, Goa',
    },
  },
  {
    slug: 'banquets',
    name: 'Banquets & Leisure',
    eyebrow: 'Banquets and leisure',
    headline: 'Every enquiry, venue hold and event order in one pipeline.',
    summary:
      'Sales and catering teams manage enquiries, proposals, venue availability and event execution with the kitchen and finance reading the same order.',
    points: [
      {
        title: 'Pipeline with dates',
        body: 'Enquiries carry the event date and venue, so availability is checked before a proposal goes out.',
      },
      {
        title: 'Costed proposals',
        body: 'Menu, setup and add-ons are priced from the same packages the kitchen executes.',
      },
      {
        title: 'Event orders',
        body: 'One document drives setup, staffing, kitchen prep and the final invoice.',
      },
      {
        title: 'Leisure packaging',
        body: 'Resorts bundle rooms, activities and transfers with the margin visible per component.',
      },
    ],
    stats: [
      { value: '₹ 18.4L', label: 'Confirmed banquet value' },
      { value: '62%', label: 'Enquiry-to-confirm rate' },
      { value: '11', label: 'Events this week' },
    ],
    productSlugs: ['fx-sales-and-catering', 'banquet-booking', 'fx-crs', 'leisure'],
    quote: {
      text: 'Banquet enquiries, costing and the event order finally sit in one place, so sales and the kitchen quote from the same numbers.',
      name: 'Director of sales',
      property: 'Convention hotel, Middle East',
    },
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
    href: '/insights',
    author: 'Editorial team',
    date: 'Nov 2026',
    excerpt: 'Where purchasing, receiving and consumption leak margin, and what to instrument first.',
  },
  {
    title: 'The technology guide for holiday hospitality',
    href: '/insights',
    author: 'Editorial team',
    date: 'Nov 2026',
    excerpt: 'Peak-season booking, staffing and guest messaging without adding headcount.',
  },
  {
    title: 'Hospitality workforce management: strategies and digital solutions',
    href: '/insights',
    author: 'Editorial team',
    date: 'Oct 2026',
    excerpt: 'Scheduling, attendance and payroll for properties that run shifts around the clock.',
  },
];

export const pricingPlans = [
  {
    name: 'Essential',
    price: '₹ 4,900',
    unit: 'per month, up to 20 rooms',
    summary: 'For independent properties that need the desk, the rooms and the daily close.',
    features: [
      'Front office and reservations',
      'Housekeeping board',
      'Folios, payments and invoices',
      'Direct booking engine',
      'Daily flash and standard reports',
      'Email support, 12×6',
    ],
    cta: 'Start with Essential',
    highlight: false,
  },
  {
    name: 'Professional',
    price: '₹ 11,900',
    unit: 'per month, up to 60 rooms',
    summary: 'For full-service hotels running outlets, rates and a back office.',
    features: [
      'Everything in Essential',
      'POS, KDS and banquet sales',
      'Rate plans, packages and channel manager',
      'Accounts receivable and payable',
      'Stores and recipe costing',
      'Owner reporting pack',
      'Priority support, 24×7',
    ],
    cta: 'Choose Professional',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'multi-property and chains',
    summary: 'For groups that need central reservations, consolidation and controls.',
    features: [
      'Everything in Professional',
      'Central reservations and CRS',
      'Consolidated group reporting',
      'Central procurement',
      'SSO, custom roles and audit exports',
      'Dedicated success manager',
      '99.9% uptime commitment',
    ],
    cta: 'Talk to sales',
    highlight: false,
  },
];

export const integrationGroups = [
  {
    name: 'Distribution',
    body: 'Two-way rates and availability with OTAs, GDS and metasearch.',
    names: ['SiteMinder', 'STAAH', 'Booking.com', 'Expedia', 'Agoda', 'Google Hotel Ads'],
  },
  {
    name: 'Payments',
    body: 'Tokenised card payments, UPI, wallets and payment links.',
    names: ['Razorpay', 'Stripe', 'PayU', 'Adyen', 'UPI', 'HDFC SmartHub'],
  },
  {
    name: 'Accounting',
    body: 'Chart-of-accounts mapping and daily revenue exports.',
    names: ['Tally Prime', 'Zoho Books', 'SAP Business One', 'Oracle NetSuite', 'Xero', 'QuickBooks'],
  },
  {
    name: 'Guest experience',
    body: 'Messaging, reviews, upsells and digital check-in.',
    names: ['WhatsApp Business', 'Twilio', 'TrustYou', 'ReviewPro', 'Duve', 'Canary'],
  },
  {
    name: 'Hardware and access',
    body: 'Door locks, key cards, printers and payment terminals.',
    names: ['Onity', 'Salto', 'dormakaba', 'Assa Abloy', 'Epson', 'Ingenico'],
  },
  {
    name: 'Revenue and CRM',
    body: 'Rate shopping, forecasting and marketing automation.',
    names: ['IDeaS', 'Duetto', 'OTA Insight', 'Lighthouse', 'HubSpot', 'Mailchimp'],
  },
];

export const securityPoints = [
  {
    title: 'Role-based access, by design',
    body: 'Every screen and action is permissioned by role, property and department, with maker-checker on money movements.',
  },
  {
    title: 'Audit trail that answers questions',
    body: 'Rate changes, voids, discounts, refunds and folio edits record who, when and why, and export for audit.',
  },
  {
    title: 'Encryption in transit and at rest',
    body: 'TLS 1.3 for every connection, AES-256 at rest, and tokenised card data through the payment provider.',
  },
  {
    title: 'Data residency options',
    body: 'India and EU hosting regions, with contractual data-processing terms and a documented sub-processor list.',
  },
  {
    title: 'Tested recovery',
    body: 'Point-in-time recovery, encrypted backups and a tested disaster-recovery runbook with a 4-hour RTO.',
  },
  {
    title: 'Compliance alignment',
    body: 'Controls aligned to ISO 27001 and SOC 2, PCI-DSS handled by the payment provider, and India DPDP-aware consent flows.',
  },
];

export const faqs = [
  {
    q: 'How long does implementation take?',
    a: 'A single property is typically live in two to four weeks: data migration, rate and room setup, staff training and a parallel run over one weekend. Groups are phased property by property.',
  },
  {
    q: 'Can we keep our existing channel manager?',
    a: 'Yes. The platform exposes two-way rate and availability interfaces, and we certify the connection before go-live. You can also switch to the included channel manager.',
  },
  {
    q: 'What happens to our historical data?',
    a: 'Guest profiles, companies, rate plans and open balances are migrated with a documented mapping. Historical folios stay readable and exportable.',
  },
  {
    q: 'Is there a mobile app for staff?',
    a: 'Housekeeping, approvals and the owner dashboard are mobile-first in the browser, with a native shell for housekeeping and management.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'By room count and the modules enabled, billed monthly or annually. There is no per-user licence for front desk or housekeeping roles.',
  },
  {
    q: 'Do you support multiple currencies and taxes?',
    a: 'Yes. Multi-currency folios, city ledger and tax rules by property, including GST slabs, service charge and local tourism taxes.',
  },
];

export const careers = [
  { role: 'Senior product engineer, PMS', team: 'Product engineering', location: 'Bengaluru / remote' },
  { role: 'Implementation consultant, hotels', team: 'Customer success', location: 'Dubai' },
  { role: 'Support specialist, night shift', team: 'Support', location: 'Bengaluru' },
  { role: 'Revenue management analyst', team: 'Data', location: 'Remote, India' },
  { role: 'Enterprise account executive', team: 'Sales', location: 'Mumbai' },
];
