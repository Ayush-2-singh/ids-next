export type AppNavItem = { label: string; href: string };

export type AppNavGroup = { title: string; items: AppNavItem[] };

export const appNavGroups: AppNavGroup[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Today', href: '/app' },
      { label: 'Owner view', href: '/app/owner' },
      { label: 'Reports', href: '/app/reports' },
    ],
  },
  {
    title: 'Front office',
    items: [
      { label: 'Reservations', href: '/app/reservations' },
      { label: 'Front desk', href: '/app/front-desk' },
      { label: 'Rooms', href: '/app/rooms' },
      { label: 'Housekeeping', href: '/app/housekeeping' },
      { label: 'Guests', href: '/app/guests' },
      { label: 'Billing and folios', href: '/app/billing' },
    ],
  },
  {
    title: 'Revenue',
    items: [
      { label: 'Rates and inventory', href: '/app/rates' },
      { label: 'Channels', href: '/app/channels' },
    ],
  },
  {
    title: 'Outlets',
    items: [
      { label: 'Point of sale', href: '/app/pos' },
      { label: 'Banquets and events', href: '/app/banquets' },
      { label: 'Spa and wellness', href: '/app/spa' },
    ],
  },
  {
    title: 'Business',
    items: [
      { label: 'Finance', href: '/app/finance' },
      { label: 'Procurement', href: '/app/procurement' },
      { label: 'Team and rosters', href: '/app/staff' },
      { label: 'Settings', href: '/app/settings' },
    ],
  },
];

export const appModuleCount = appNavGroups.reduce((total, group) => total + group.items.length, 0);
