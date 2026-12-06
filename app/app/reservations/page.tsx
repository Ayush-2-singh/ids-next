import Link from 'next/link';
import { Card, Kpi, PageHeader, Pill, Tabs, money, statusTone } from '@/components/app-ui';
import { reservations } from '@/lib/demo';

const unassigned = reservations.filter((reservation) => reservation.room === '—');

export default function ReservationsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Reservations"
        description="Every booking on one timeline: individual, group, corporate and channel reservations for the next 30 days."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Import group rooming list
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New reservation
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="On the books" value="86" delta="+12" note="vs last week" />
        <Kpi label="Arriving today" value="27" delta="4 unassigned" note="before 18:00" accent="neutral" />
        <Kpi label="In-house" value="41" delta="6 VIP" note="profiles" accent="neutral" />
        <Kpi label="Departing" value="19" delta="₹ 46,200" note="open balance" accent="neutral" />
        <Kpi label="Average rate" value="₹ 7,420" delta="+3.1%" note="on the books" />
      </div>

      <Card bodyClassName="">
        <Tabs items={['Calendar', 'Reservation list', 'Groups and blocks', 'Waitlist']} active={1} />
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
          <label className="relative min-w-[200px] flex-1">
            <span className="sr-only">Search reservations</span>
            <input className="app-input" placeholder="Search guest, confirmation, company or room…" type="search" />
          </label>
          <select className="app-input w-auto" defaultValue="all" aria-label="Status">
            <option value="all">All statuses</option>
            <option>Arriving</option>
            <option>In-house</option>
            <option>Confirmed</option>
            <option>Tentative</option>
          </select>
          <select className="app-input w-auto" defaultValue="all" aria-label="Channel">
            <option value="all">All channels</option>
            <option>Direct</option>
            <option>OTA</option>
            <option>Corporate</option>
          </select>
          <select className="app-input w-auto" defaultValue="arrival" aria-label="Sort">
            <option value="arrival">Arrival date</option>
            <option value="guest">Guest name</option>
            <option value="balance">Balance</option>
          </select>
        </div>

        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Reservation</th>
                <th>Guest</th>
                <th>Room</th>
                <th>Stay</th>
                <th className="num">Nights</th>
                <th className="num">Rate</th>
                <th>Channel</th>
                <th>Status</th>
                <th className="num">Balance</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>
                    <span className="font-semibold text-brand-900">{reservation.id}</span>
                    {reservation.note && <span className="mt-0.5 block max-w-[190px] truncate text-[10px] text-ink-300">{reservation.note}</span>}
                  </td>
                  <td className="font-medium">{reservation.guest}</td>
                  <td>
                    {reservation.room === '—' ? <span className="text-ink-300">Unassigned</span> : reservation.room}
                    <span className="block text-[10px] text-ink-300">{reservation.type}</span>
                  </td>
                  <td className="whitespace-nowrap text-ink-600">
                    {reservation.arrival} → {reservation.departure}
                  </td>
                  <td className="num">{reservation.nights}</td>
                  <td className="num">{money(reservation.rate)}</td>
                  <td className="text-ink-600">{reservation.channel}</td>
                  <td>
                    <Pill tone={statusTone(reservation.status)}>{reservation.status}</Pill>
                  </td>
                  <td className={`num ${reservation.balance > 0 ? 'font-semibold' : 'text-ink-300'}`}>
                    {reservation.balance > 0 ? money(reservation.balance) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Group and block calendar" subtitle="Holds that affect availability this week">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Group</th>
                  <th>Company</th>
                  <th className="num">Rooms</th>
                  <th>Dates</th>
                  <th>Cut-off</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold">Sunrise Logistics annual meet</td>
                  <td className="text-ink-600">Sunrise Logistics</td>
                  <td className="num">8</td>
                  <td>10–13 Dec</td>
                  <td>08 Dec</td>
                  <td><Pill tone="success">Confirmed</Pill></td>
                </tr>
                <tr>
                  <td className="font-semibold">Kapoor wedding block</td>
                  <td className="text-ink-600">Private</td>
                  <td className="num">24</td>
                  <td>11–14 Dec</td>
                  <td>07 Dec</td>
                  <td><Pill tone="warning">Tentative</Pill></td>
                </tr>
                <tr>
                  <td className="font-semibold">Northbridge offsite</td>
                  <td className="text-ink-600">Northbridge Capital</td>
                  <td className="num">12</td>
                  <td>16–18 Dec</td>
                  <td>10 Dec</td>
                  <td><Pill tone="info">Proposal</Pill></td>
                </tr>
                <tr>
                  <td className="font-semibold">TUI winter allotment</td>
                  <td className="text-ink-600">TUI India</td>
                  <td className="num">18</td>
                  <td>20–31 Dec</td>
                  <td>12 Dec</td>
                  <td><Pill tone="success">Confirmed</Pill></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Needs action" subtitle="Before the next arrivals">
          <ul className="divide-y divide-line">
            <li className="px-5 py-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-semibold text-brand-900">Unassigned arrivals</p>
                <Pill tone="warning">{unassigned.length}</Pill>
              </div>
              <p className="mt-1 text-[11px] text-ink-600">Assign before 14:00 to keep check-in under 5 minutes.</p>
              <Link href="/app/front-desk" className="mt-2 inline-block text-[11px] font-semibold text-brand-600">Go to front desk →</Link>
            </li>
            <li className="px-5 py-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-semibold text-brand-900">Rate hold expiring</p>
                <Pill tone="info">Sanjay Pillai</Pill>
              </div>
              <p className="mt-1 text-[11px] text-ink-600">Tentative corporate rate held until 08 Dec, 18:00.</p>
            </li>
            <li className="px-5 py-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-semibold text-brand-900">Deposits to collect</p>
                <Pill tone="warning">3</Pill>
              </div>
              <p className="mt-1 text-[11px] text-ink-600">₹ 62,400 pending on confirmed channel bookings.</p>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
