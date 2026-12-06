export const properties = [
  { id: 'grand', name: 'The Grand Meridian', city: 'Bengaluru', rooms: 148, code: 'BLR-01' },
  { id: 'palms', name: 'Palms Resort', city: 'Goa', rooms: 96, code: 'GOA-02' },
  { id: 'airport', name: 'Meridian Airport', city: 'Hyderabad', rooms: 64, code: 'HYD-03' },
];

export type ReservationStatus =
  | 'Confirmed'
  | 'Arriving'
  | 'In-house'
  | 'Departing'
  | 'Tentative'
  | 'Group'
  | 'Cancelled';

export type Reservation = {
  id: string;
  guest: string;
  room: string;
  type: string;
  arrival: string;
  departure: string;
  nights: number;
  rate: number;
  status: ReservationStatus;
  channel: string;
  balance: number;
  note?: string;
};

export const reservations: Reservation[] = [
  { id: 'RES-24107', guest: 'Aarav Mehta', room: '412', type: 'Deluxe King', arrival: '06 Dec', departure: '09 Dec', nights: 3, rate: 7800, status: 'In-house', channel: 'Direct', balance: 12400, note: 'Anniversary — cake on 7th' },
  { id: 'RES-24108', guest: 'Priya Nair', room: '308', type: 'Premier Twin', arrival: '06 Dec', departure: '08 Dec', nights: 2, rate: 6400, status: 'In-house', channel: 'Booking.com', balance: 0 },
  { id: 'RES-24109', guest: 'Rohan Kapoor', room: '516', type: 'Club Suite', arrival: '06 Dec', departure: '10 Dec', nights: 4, rate: 11200, status: 'In-house', channel: 'Corporate', balance: 28600 },
  { id: 'RES-24110', guest: 'Meera Iyer', room: '204', type: 'Deluxe Queen', arrival: '06 Dec', departure: '07 Dec', nights: 1, rate: 5900, status: 'Arriving', channel: 'Direct', balance: 5900 },
  { id: 'RES-24111', guest: 'Daniel Fischer', room: '—', type: 'Deluxe King', arrival: '06 Dec', departure: '11 Dec', nights: 5, rate: 8100, status: 'Arriving', channel: 'Expedia', balance: 0, note: 'Airport pickup 18:40' },
  { id: 'RES-24112', guest: 'Kavya Reddy', room: '—', type: 'Premier King', arrival: '06 Dec', departure: '08 Dec', nights: 2, rate: 7200, status: 'Arriving', channel: 'Direct', balance: 7200 },
  { id: 'RES-24113', guest: 'Arjun Malhotra', room: '—', type: 'Deluxe Twin', arrival: '06 Dec', departure: '09 Dec', nights: 3, rate: 6800, status: 'Arriving', channel: 'MakeMyTrip', balance: 0 },
  { id: 'RES-24114', guest: 'Sana Qureshi', room: '—', type: 'Club Suite', arrival: '06 Dec', departure: '08 Dec', nights: 2, rate: 11800, status: 'Arriving', channel: 'Travel agent', balance: 0, note: 'Late check-in, 23:00' },
  { id: 'RES-24115', guest: 'Vikram Shah', room: '402', type: 'Deluxe King', arrival: '05 Dec', departure: '07 Dec', nights: 2, rate: 7600, status: 'Departing', channel: 'Corporate', balance: 0 },
  { id: 'RES-24116', guest: 'Nisha Verma', room: '219', type: 'Deluxe Queen', arrival: '04 Dec', departure: '06 Dec', nights: 2, rate: 6100, status: 'Departing', channel: 'Booking.com', balance: 2400 },
  { id: 'RES-24117', guest: 'Aditya Rao', room: '—', type: 'Premier Twin', arrival: '07 Dec', departure: '09 Dec', nights: 2, rate: 6900, status: 'Confirmed', channel: 'Direct', balance: 0 },
  { id: 'RES-24118', guest: 'Helena Costa', room: '—', type: 'Club Suite', arrival: '07 Dec', departure: '12 Dec', nights: 5, rate: 12400, status: 'Confirmed', channel: 'TUI', balance: 0 },
  { id: 'RES-24119', guest: 'Sanjay Pillai', room: '—', type: 'Deluxe King', arrival: '08 Dec', departure: '10 Dec', nights: 2, rate: 7900, status: 'Tentative', channel: 'Corporate', balance: 0, note: 'Rate held 48h' },
  { id: 'RES-24120', guest: 'Ishita Bose', room: '—', type: 'Deluxe Twin', arrival: '09 Dec', departure: '11 Dec', nights: 2, rate: 6600, status: 'Confirmed', channel: 'Agoda', balance: 0 },
  { id: 'RES-24121', guest: 'Sunrise Logistics — group', room: '201–208', type: 'Deluxe Twin × 8', arrival: '10 Dec', departure: '13 Dec', nights: 3, rate: 6200, status: 'Group', channel: 'Corporate', balance: 148800, note: '8 rooms, conference day 11th' },
  { id: 'RES-24122', guest: 'Thomas Becker', room: '—', type: 'Deluxe King', arrival: '12 Dec', departure: '15 Dec', nights: 3, rate: 7500, status: 'Cancelled', channel: 'Expedia', balance: 0 },
];

export type RoomStatus = 'Occupied' | 'Vacant clean' | 'Vacant dirty' | 'Inspected' | 'Out of order';

export type Room = {
  number: string;
  type: string;
  floor: number;
  status: RoomStatus;
  guest?: string;
  departure?: string;
  note?: string;
};

export const rooms: Room[] = [
  { number: '201', type: 'Deluxe Twin', floor: 2, status: 'Occupied', guest: 'R. Shah', departure: '07 Dec' },
  { number: '202', type: 'Deluxe Twin', floor: 2, status: 'Vacant dirty', note: 'Checkout 11:20' },
  { number: '203', type: 'Deluxe Queen', floor: 2, status: 'Inspected' },
  { number: '204', type: 'Deluxe Queen', floor: 2, status: 'Vacant clean', note: 'Arrival held' },
  { number: '205', type: 'Deluxe Twin', floor: 2, status: 'Occupied', guest: 'M. Das', departure: '08 Dec' },
  { number: '206', type: 'Deluxe King', floor: 2, status: 'Out of order', note: 'AC compressor — engineering' },
  { number: '207', type: 'Deluxe Twin', floor: 2, status: 'Vacant clean' },
  { number: '208', type: 'Deluxe Twin', floor: 2, status: 'Vacant clean' },
  { number: '301', type: 'Premier King', floor: 3, status: 'Occupied', guest: 'L. Fernandes', departure: '09 Dec' },
  { number: '302', type: 'Premier Twin', floor: 3, status: 'Occupied', guest: 'A. Gupta', departure: '07 Dec' },
  { number: '303', type: 'Premier King', floor: 3, status: 'Vacant dirty' },
  { number: '304', type: 'Premier Twin', floor: 3, status: 'Vacant clean' },
  { number: '305', type: 'Premier King', floor: 3, status: 'Occupied', guest: 'S. Menon', departure: '10 Dec' },
  { number: '306', type: 'Premier Twin', floor: 3, status: 'Inspected' },
  { number: '307', type: 'Premier King', floor: 3, status: 'Vacant clean' },
  { number: '308', type: 'Premier Twin', floor: 3, status: 'Occupied', guest: 'P. Nair', departure: '08 Dec' },
  { number: '401', type: 'Deluxe King', floor: 4, status: 'Occupied', guest: 'V. Shah', departure: '07 Dec' },
  { number: '402', type: 'Deluxe King', floor: 4, status: 'Occupied', guest: 'K. Bhat', departure: '08 Dec' },
  { number: '403', type: 'Deluxe Twin', floor: 4, status: 'Vacant dirty' },
  { number: '404', type: 'Deluxe King', floor: 4, status: 'Vacant clean' },
  { number: '412', type: 'Deluxe King', floor: 4, status: 'Occupied', guest: 'A. Mehta', departure: '09 Dec' },
  { number: '501', type: 'Club Suite', floor: 5, status: 'Occupied', guest: 'R. Kapoor', departure: '10 Dec' },
  { number: '502', type: 'Club Suite', floor: 5, status: 'Vacant clean' },
  { number: '516', type: 'Club Suite', floor: 5, status: 'Occupied', guest: 'R. Kapoor', departure: '10 Dec' },
];

export const roomMix = [
  { type: 'Deluxe Queen', total: 36, occupied: 31, rate: 5900 },
  { type: 'Deluxe King', total: 48, occupied: 41, rate: 7800 },
  { type: 'Premier Twin', total: 32, occupied: 26, rate: 6400 },
  { type: 'Club Suite', total: 20, occupied: 15, rate: 11400 },
];

export const housekeepingTasks = [
  { room: '202', task: 'Departure clean', assignee: 'Lakshmi R.', priority: 'High', status: 'In progress', started: '11:30', minutes: 25 },
  { room: '303', task: 'Departure clean', assignee: 'Geeta P.', priority: 'High', status: 'Pending', started: '—', minutes: 0 },
  { room: '403', task: 'Departure clean', assignee: 'Lakshmi R.', priority: 'Normal', status: 'Pending', started: '—', minutes: 0 },
  { room: '412', task: 'Stayover', assignee: 'Mamta S.', priority: 'Normal', status: 'Done', started: '09:40', minutes: 18 },
  { room: '308', task: 'Stayover', assignee: 'Mamta S.', priority: 'Normal', status: 'Done', started: '10:05', minutes: 16 },
  { room: '516', task: 'Turndown', assignee: 'Ritu K.', priority: 'Low', status: 'Pending', started: '—', minutes: 0 },
  { room: '206', task: 'Maintenance — AC', assignee: 'Engineering', priority: 'High', status: 'In progress', started: '08:15', minutes: 190 },
  { room: '305', task: 'Deep clean', assignee: 'Geeta P.', priority: 'Low', status: 'Pending', started: '—', minutes: 0 },
];

export const guests = [
  { name: 'Aarav Mehta', email: 'aarav.mehta@example.com', phone: '+91 98200 11442', country: 'India', tier: 'Platinum', stays: 14, nights: 42, last: '06 Dec 2026', spend: 486000, note: 'Prefers high floor, feather-free pillows' },
  { name: 'Priya Nair', email: 'priya.nair@example.com', phone: '+91 99400 88213', country: 'India', tier: 'Gold', stays: 8, nights: 19, last: '06 Dec 2026', spend: 168400, note: 'Vegetarian; early breakfast' },
  { name: 'Rohan Kapoor', email: 'r.kapoor@northbridge.example', phone: '+91 98110 30927', country: 'India', tier: 'Platinum', stays: 22, nights: 78, last: '06 Dec 2026', spend: 1240000, note: 'Corporate — Northbridge Capital' },
  { name: 'Daniel Fischer', email: 'd.fischer@example.de', phone: '+49 171 220 8841', country: 'Germany', tier: 'Gold', stays: 3, nights: 11, last: '28 Sep 2026', spend: 96400, note: 'Airport transfer each stay' },
  { name: 'Kavya Reddy', email: 'kavya.reddy@example.com', phone: '+91 90000 45118', country: 'India', tier: 'Silver', stays: 2, nights: 5, last: '12 Aug 2026', spend: 34200, note: 'Anniversary in December' },
  { name: 'Helena Costa', email: 'helena.costa@example.pt', phone: '+351 912 774 006', country: 'Portugal', tier: 'Gold', stays: 6, nights: 24, last: '02 Mar 2026', spend: 244800, note: 'Spa package, late dinner' },
  { name: 'Vikram Shah', email: 'vikram.shah@example.com', phone: '+91 98670 11803', country: 'India', tier: 'Silver', stays: 5, nights: 12, last: '05 Dec 2026', spend: 91200, note: 'Invoice to employer' },
  { name: 'Sana Qureshi', email: 'sana.q@example.com', phone: '+91 99870 66214', country: 'India', tier: 'Gold', stays: 9, nights: 21, last: '19 Nov 2026', spend: 212600, note: 'Allergic to nuts' },
];

export const folios = [
  { id: 'F-8841', guest: 'Aarav Mehta', room: '412', opened: '06 Dec', charges: 31200, payments: 18800, balance: 12400, status: 'Open' },
  { id: 'F-8842', guest: 'Rohan Kapoor', room: '516', opened: '06 Dec', charges: 72400, payments: 43800, balance: 28600, status: 'Open' },
  { id: 'F-8843', guest: 'Priya Nair', room: '308', opened: '06 Dec', charges: 16800, payments: 16800, balance: 0, status: 'Settled' },
  { id: 'F-8844', guest: 'Vikram Shah', room: '402', opened: '05 Dec', charges: 22400, payments: 22400, balance: 0, status: 'Settled' },
  { id: 'F-8845', guest: 'Nisha Verma', room: '219', opened: '04 Dec', charges: 14600, payments: 12200, balance: 2400, status: 'Open' },
  { id: 'F-8846', guest: 'Sunrise Logistics', room: '201–208', opened: '01 Dec', charges: 384000, payments: 235200, balance: 148800, status: 'City ledger' },
  { id: 'F-8847', guest: 'Ananya Ghosh', room: '305', opened: '05 Dec', charges: 9800, payments: 9800, balance: 0, status: 'Settled' },
  { id: 'F-8848', guest: 'Karan Bedi', room: '205', opened: '03 Dec', charges: 26600, payments: 15000, balance: 11600, status: 'Open' },
];

export const rateCalendar = {
  days: [
    { day: 'Mon', date: '07 Dec', occ: 78, deluxe: 7200, premier: 8200, suite: 11800, avail: 12, restriction: '—' },
    { day: 'Tue', date: '08 Dec', occ: 82, deluxe: 7400, premier: 8400, suite: 12000, avail: 9, restriction: '2-night min' },
    { day: 'Wed', date: '09 Dec', occ: 88, deluxe: 8100, premier: 9200, suite: 13400, avail: 5, restriction: '3-night min' },
    { day: 'Thu', date: '10 Dec', occ: 91, deluxe: 8600, premier: 9800, suite: 14200, avail: 3, restriction: 'CTA' },
    { day: 'Fri', date: '11 Dec', occ: 94, deluxe: 9200, premier: 10600, suite: 15400, avail: 2, restriction: 'Closed' },
    { day: 'Sat', date: '12 Dec', occ: 96, deluxe: 9800, premier: 11200, suite: 16200, avail: 1, restriction: 'Closed' },
    { day: 'Sun', date: '13 Dec', occ: 79, deluxe: 7600, premier: 8600, suite: 12400, avail: 14, restriction: '—' },
  ],
  ratePlans: [
    { name: 'Best Available', code: 'BAR', type: 'Public', adjusts: 'Base', status: 'Active' },
    { name: 'Corporate — Northbridge', code: 'CORP-NB', type: 'Negotiated', adjusts: '-12%', status: 'Active' },
    { name: 'Advance purchase 14', code: 'AP14', type: 'Public', adjusts: '-8%, non-refundable', status: 'Active' },
    { name: 'Weekend escape', code: 'WKND', type: 'Package', adjusts: 'Breakfast + spa credit', status: 'Draft' },
  ],
};

export const channels = [
  { name: 'Booking.com', type: 'OTA', commission: '15%', bookings: 18, revenue: 148600, sync: 'In sync', last: '2 min ago' },
  { name: 'Expedia', type: 'OTA', commission: '17%', bookings: 11, revenue: 96200, sync: 'In sync', last: '3 min ago' },
  { name: 'MakeMyTrip', type: 'OTA', commission: '16%', bookings: 9, revenue: 71400, sync: 'In sync', last: '5 min ago' },
  { name: 'Agoda', type: 'OTA', commission: '18%', bookings: 6, revenue: 48200, sync: 'Lagging', last: '42 min ago' },
  { name: 'Direct — website', type: 'Direct', commission: '0%', bookings: 14, revenue: 162800, sync: 'In sync', last: '1 min ago' },
  { name: 'Corporate / GDS', type: 'GDS', commission: '10%', bookings: 7, revenue: 88600, sync: 'In sync', last: '8 min ago' },
];

export const posOutlets = [
  { name: 'Meridian Kitchen', covers: 186, sales: 268400, avgCheck: 1443, openTabs: 7, target: 240000 },
  { name: 'Lobby Bar', covers: 92, sales: 86200, avgCheck: 937, openTabs: 4, target: 72000 },
  { name: 'Poolside Grill', covers: 64, sales: 71400, avgCheck: 1116, openTabs: 2, target: 68000 },
  { name: 'In-room dining', covers: 48, sales: 56800, avgCheck: 1183, openTabs: 1, target: 46000 },
];

export const posOrders = [
  { id: '#ORD-9124', outlet: 'Meridian Kitchen', table: 'T-12', items: 4, amount: 5840, status: 'Served', time: '13:42', server: 'Nikhil' },
  { id: '#ORD-9125', outlet: 'Lobby Bar', table: 'B-03', items: 2, amount: 1860, status: 'Open', time: '13:48', server: 'Farah' },
  { id: '#ORD-9126', outlet: 'Poolside Grill', table: 'P-07', items: 3, amount: 3240, status: 'In kitchen', time: '13:51', server: 'Ravi' },
  { id: '#ORD-9127', outlet: 'In-room dining', table: 'Room 516', items: 2, amount: 2180, status: 'Delivered', time: '13:55', server: 'Anil' },
  { id: '#ORD-9128', outlet: 'Meridian Kitchen', table: 'T-04', items: 6, amount: 9260, status: 'In kitchen', time: '14:02', server: 'Nikhil' },
];

export const banquetEvents = [
  { name: 'Northbridge annual partner meet', venue: 'Grand Ballroom', date: '10 Dec', pax: 240, value: 780000, status: 'Confirmed', owner: 'Ritika S.' },
  { name: 'Kapoor–Rao wedding reception', venue: 'Lawn + Ballroom', date: '12 Dec', pax: 420, value: 1640000, status: 'Confirmed', owner: 'Ritika S.' },
  { name: 'Medlife product launch', venue: 'Terrace', date: '14 Dec', pax: 120, value: 320000, status: 'Proposal', owner: 'Sameer K.' },
  { name: 'Sunrise Logistics conference', venue: 'Hall B', date: '11 Dec', pax: 90, value: 186000, status: 'Confirmed', owner: 'Sameer K.' },
  { name: 'Agarwal sangeet', venue: 'Lawn', date: '18 Dec', pax: 260, value: 940000, status: 'Hold', owner: 'Ritika S.' },
];

export const spaAppointments = [
  { time: '10:00', guest: 'Helena Costa', treatment: 'Deep tissue 60', therapist: 'Anita', room: 'S-1', status: 'Done', price: 4200 },
  { time: '11:30', guest: 'Priya Nair', treatment: 'Aroma facial 45', therapist: 'Divya', room: 'S-3', status: 'Done', price: 3400 },
  { time: '13:00', guest: 'Walk-in', treatment: 'Head massage 30', therapist: 'Anita', room: 'S-2', status: 'In progress', price: 1800 },
  { time: '14:30', guest: 'Rohan Kapoor', treatment: 'Sports massage 60', therapist: 'Rahul', room: 'S-1', status: 'Confirmed', price: 4600 },
  { time: '16:00', guest: 'Sana Qureshi', treatment: 'Signature ritual 90', therapist: 'Divya', room: 'S-4', status: 'Confirmed', price: 6800 },
  { time: '17:30', guest: 'Kavya Reddy', treatment: 'Couples package', therapist: 'Rahul + Anita', room: 'S-5', status: 'Confirmed', price: 9800 },
];

export const therapists = [
  { name: 'Anita Rao', utilisation: 82, treatments: 6, rating: 4.9 },
  { name: 'Divya Menon', utilisation: 74, treatments: 5, rating: 4.8 },
  { name: 'Rahul Shetty', utilisation: 61, treatments: 4, rating: 4.7 },
];

export const monthSeries = [
  { month: 'Jun', occ: 68, adr: 6100, revpar: 4148 },
  { month: 'Jul', occ: 71, adr: 6250, revpar: 4438 },
  { month: 'Aug', occ: 74, adr: 6480, revpar: 4795 },
  { month: 'Sep', occ: 72, adr: 6550, revpar: 4716 },
  { month: 'Oct', occ: 79, adr: 6980, revpar: 5514 },
  { month: 'Nov', occ: 83, adr: 7260, revpar: 6026 },
  { month: 'Dec', occ: 84, adr: 7420, revpar: 6248 },
];

export const segmentMix = [
  { name: 'Transient', value: 38, color: '#12507a' },
  { name: 'Corporate', value: 27, color: '#00a3a1' },
  { name: 'OTA', value: 21, color: '#8b6ce0' },
  { name: 'Group', value: 14, color: '#f0a93b' },
];

export const topReports = [
  { name: 'Daily flash (USALI)', schedule: 'Daily, 07:00', owner: 'GM', last: 'Today 07:00' },
  { name: 'Manager’s report', schedule: 'Daily, 06:30', owner: 'Front office', last: 'Today 06:30' },
  { name: 'Revenue by segment', schedule: 'Weekly, Mon', owner: 'Revenue', last: 'Mon 08:00' },
  { name: 'GOP and flow-through', schedule: 'Monthly, 3rd', owner: 'Finance', last: '03 Dec 09:12' },
  { name: 'Accounts receivable ageing', schedule: 'Weekly, Fri', owner: 'Finance', last: 'Fri 17:00' },
  { name: 'Housekeeping productivity', schedule: 'Daily, 18:00', owner: 'Housekeeping', last: 'Yesterday 18:00' },
];

export const plLines = [
  { line: 'Rooms revenue', actual: 4820000, budget: 4620000 },
  { line: 'Food and beverage', actual: 2180000, budget: 2240000 },
  { line: 'Spa and wellness', actual: 486000, budget: 450000 },
  { line: 'Banquets and events', actual: 1640000, budget: 1500000 },
  { line: 'Other operated departments', actual: 192000, budget: 180000 },
  { line: 'Total revenue', actual: 9316000, budget: 8990000 },
  { line: 'Departmental expenses', actual: 3480000, budget: 3360000 },
  { line: 'Undistributed expenses', actual: 1980000, budget: 1920000 },
  { line: 'Gross operating profit', actual: 3856000, budget: 3710000 },
];

export const invoices = [
  { id: 'INV-2604', account: 'Northbridge Capital', issued: '01 Dec', due: '15 Dec', amount: 286400, status: 'Sent' },
  { id: 'INV-2605', account: 'Sunrise Logistics', issued: '01 Dec', due: '16 Dec', amount: 148800, status: 'Overdue' },
  { id: 'INV-2606', account: 'MakeMyTrip', issued: '03 Dec', due: '18 Dec', amount: 96200, status: 'Paid' },
  { id: 'INV-2607', account: 'TUI India', issued: '04 Dec', due: '19 Dec', amount: 214000, status: 'Draft' },
  { id: 'INV-2608', account: 'Medlife', issued: '05 Dec', due: '20 Dec', amount: 320000, status: 'Sent' },
];

export const purchaseOrders = [
  { id: 'PO-1184', supplier: 'FreshRoute Produce', items: 14, value: 84600, status: 'Awaiting approval', delivery: '07 Dec' },
  { id: 'PO-1185', supplier: 'CleanCo Chemicals', items: 6, value: 41200, status: 'Sent', delivery: '08 Dec' },
  { id: 'PO-1186', supplier: 'Metro Linen', items: 3, value: 128000, status: 'Part received', delivery: '06 Dec' },
  { id: 'PO-1187', supplier: 'Bluewave Seafood', items: 9, value: 96400, status: 'Draft', delivery: '09 Dec' },
  { id: 'PO-1188', supplier: 'Elektra Maintenance', items: 2, value: 38500, status: 'Approved', delivery: '10 Dec' },
];

export const stockAlerts = [
  { item: 'Espresso beans', store: 'Main store', onHand: 8, par: 24, unit: 'kg' },
  { item: 'Bath towels', store: 'Housekeeping', onHand: 120, par: 240, unit: 'pcs' },
  { item: 'Olive oil 5L', store: 'Kitchen', onHand: 4, par: 12, unit: 'tin' },
  { item: 'Toiletries kit', store: 'Housekeeping', onHand: 86, par: 200, unit: 'set' },
];

export const staffShifts = [
  { name: 'Ritika Sharma', role: 'Director of sales', shift: '09:00 – 18:00', status: 'On duty', area: 'Sales' },
  { name: 'Nikhil Joshi', role: 'F&B supervisor', shift: '11:00 – 23:00', status: 'On duty', area: 'Meridian Kitchen' },
  { name: 'Lakshmi Rao', role: 'Housekeeping attendant', shift: '07:00 – 15:00', status: 'On duty', area: 'Floors 2–4' },
  { name: 'Arun Pillai', role: 'Front desk agent', shift: '14:00 – 22:00', status: 'Starting soon', area: 'Reception' },
  { name: 'Farah Khan', role: 'Bartender', shift: '16:00 – 00:00', status: 'Starting soon', area: 'Lobby Bar' },
  { name: 'Manoj Kumar', role: 'Night auditor', shift: '23:00 – 07:00', status: 'Off today', area: 'Front office' },
];

export const attendance = [
  { label: 'On duty', value: 34, tone: 'success' as const },
  { label: 'Starting soon', value: 8, tone: 'info' as const },
  { label: 'Off today', value: 12, tone: 'neutral' as const },
];

export const notifications = [
  { title: 'Room 206 out of order', body: 'AC compressor failure. Engineering ETA 16:00.', time: '08:15', tone: 'danger' as const },
  { title: 'City ledger over limit', body: 'Sunrise Logistics crossed the ₹1,00,000 credit limit.', time: '10:40', tone: 'warning' as const },
  { title: 'Rate parity warning', body: 'Agoda is selling Deluxe King 4% below BAR for 11 Dec.', time: '11:02', tone: 'warning' as const },
  { title: 'VIP arrival', body: 'Helena Costa arrives 07 Dec, 5 nights, spa package.', time: '12:20', tone: 'info' as const },
];

export const settingsSections = [
  { name: 'Property profile', body: 'Name, address, time zone, currency, business date and tax registration.', count: '12 fields' },
  { name: 'Rooms and floors', body: 'Room types, features, floor plan, connecting rooms and out-of-order rules.', count: '148 rooms' },
  { name: 'Rate plans and packages', body: 'Base rates, derived plans, inclusions and cancellation policies.', count: '9 plans' },
  { name: 'Users and roles', body: 'Role templates, property scope, maker-checker and session policy.', count: '42 users' },
  { name: 'Outlets and taxes', body: 'POS outlets, service charge, GST slabs and local tourism tax.', count: '7 outlets' },
  { name: 'Integrations', body: 'Channel manager, payment gateway, locks, accounting and messaging.', count: '11 active' },
];
