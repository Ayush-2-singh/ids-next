import Link from 'next/link';
import {
  Bars,
  Card,
  Donut,
  Kpi,
  Legend,
  PageHeader,
  Pill,
  Progress,
  money,
  statusTone,
} from '@/components/app-ui';
import { housekeepingTasks, notifications, rateCalendar, reservations, rooms } from '@/lib/demo';

const arrivals = reservations.filter((reservation) => reservation.status === 'Arriving');
const departures = reservations.filter((reservation) => reservation.status === 'Departing');
const inHouse = reservations.filter((reservation) => reservation.status === 'In-house');

const roomStatus = [
  { label: 'Occupied', value: 125, tone: 'brand' as const },
  { label: 'Vacant clean', value: 14, tone: 'accent' as const },
  { label: 'Dirty', value: 8, tone: 'warning' as const },
  { label: 'Out of order', value: 1, tone: 'danger' as const },
];

const revenueMix = [
  { name: 'Rooms', value: 64, color: '#12507a' },
  { name: 'F&B', value: 23, color: '#00a3a1' },
  { name: 'Banquets', value: 9, color: '#f0a93b' },
  { name: 'Spa', value: 4, color: '#8b6ce0' },
];

export default function TodayPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Today"
        badge={<Pill tone="success">Live</Pill>}
        description="Sunday, 6 December 2026 · The Grand Meridian, Bengaluru · business date open."
        actions={
          <>
            <Link href="/app/front-desk" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Open front desk
            </Link>
            <Link href="/app/reservations" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New reservation
            </Link>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        <Kpi label="Occupancy" value="84.2%" delta="+6.1 pts" note="vs last week" />
        <Kpi label="ADR" value="₹ 7,420" delta="+3.1%" note="vs last week" />
        <Kpi label="RevPAR" value="₹ 6,248" delta="+8.4%" note="vs last week" />
        <Kpi label="Rooms sold" value="125 / 148" delta="+9" note="today" />
        <Kpi label="Arrivals" value="27" delta="19 departures" note="today" accent="neutral" />
        <Kpi label="Revenue today" value="₹ 4.82L" delta="+9.2%" note="vs forecast" />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Arrivals and departures"
          subtitle="27 arrivals and 19 departures expected today"
          action={<Link href="/app/front-desk" className="text-xs font-semibold text-brand-600">Open desk →</Link>}
        >
          <div className="grid gap-5 p-5 md:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-300">Arriving</p>
                <Pill tone="info">{arrivals.length} shown</Pill>
              </div>
              <ul className="mt-3 space-y-2.5">
                {arrivals.slice(0, 5).map((arrival) => (
                  <li key={arrival.id} className="flex items-start justify-between gap-3 border-b border-line pb-2.5 last:border-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-brand-900">{arrival.guest}</p>
                      <p className="mt-0.5 text-[11px] text-ink-300">
                        {arrival.type} · {arrival.nights} nights · {arrival.channel}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[12px] font-semibold text-ink-900">{arrival.room === '—' ? 'Unassigned' : arrival.room}</p>
                      <p className="text-[10px] text-ink-300">{money(arrival.rate)}/night</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-300">Departing</p>
                <Pill tone="warning">{departures.length} today</Pill>
              </div>
              <ul className="mt-3 space-y-2.5">
                {departures.map((departure) => (
                  <li key={departure.id} className="flex items-start justify-between gap-3 border-b border-line pb-2.5 last:border-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-brand-900">{departure.guest}</p>
                      <p className="mt-0.5 text-[11px] text-ink-300">
                        Room {departure.room} · {departure.channel}
                      </p>
                    </div>
                    <div className="text-right">
                      <Pill tone={departure.balance === 0 ? 'success' : 'warning'}>
                        {departure.balance === 0 ? 'Settled' : money(departure.balance)}
                      </Pill>
                    </div>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-3 rounded-lg bg-surface-50 px-3 py-2.5">
                  <span className="text-[12px] font-medium text-ink-600">In-house guests</span>
                  <span className="text-[13px] font-bold text-brand-900">{inHouse.length} profiles</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card title="Needs attention" subtitle="Across the property" action={<Pill tone="danger">4 open</Pill>}>
          <ul className="divide-y divide-line">
            {notifications.map((item) => (
              <li key={item.title} className="px-5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-brand-900">{item.title}</p>
                  <span className="text-[10px] text-ink-300">{item.time}</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card
          className="lg:col-span-2"
          title="Occupancy, next seven days"
          subtitle="On the books against 148 rooms"
          action={<Legend items={[{ label: 'Forecast occupancy', color: '#12507a' }, { label: 'Today', color: '#00a3a1' }]} />}
        >
          <div className="p-5">
            <Bars
              data={rateCalendar.days.map((day, index) => ({ label: day.day, value: day.occ, highlight: index === 0 }))}
              height={170}
              format={(value) => `${value}%`}
            />
          </div>
        </Card>

        <Card title="Revenue mix" subtitle="Today, by department">
          <div className="p-5">
            <Donut segments={revenueMix} centerValue="₹ 4.82L" centerLabel="Today" />
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card title="Room status" subtitle="148 rooms" action={<Link href="/app/rooms" className="text-xs font-semibold text-brand-600">Room plan →</Link>}>
          <div className="space-y-4 p-5">
            {roomStatus.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink-600">{item.label}</span>
                  <span className="font-bold text-brand-900">{item.value}</span>
                </div>
                <div className="mt-1.5">
                  <Progress value={(item.value / 148) * 100} tone={item.tone === 'brand' ? 'brand' : item.tone === 'warning' ? 'warning' : 'accent'} />
                </div>
              </div>
            ))}
            <div className="rounded-lg bg-surface-50 px-3 py-2.5 text-[11px] leading-relaxed text-ink-600">
              {rooms.filter((room) => room.status === 'Out of order').length} room out of order: 206, AC compressor.
            </div>
          </div>
        </Card>

        <Card
          className="lg:col-span-2"
          title="Housekeeping progress"
          subtitle={`${housekeepingTasks.filter((task) => task.status === 'Done').length} of ${housekeepingTasks.length} tasks complete`}
          action={<Link href="/app/housekeeping" className="text-xs font-semibold text-brand-600">Board →</Link>}
        >
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Task</th>
                  <th>Attendant</th>
                  <th>Status</th>
                  <th className="num">Minutes</th>
                </tr>
              </thead>
              <tbody>
                {housekeepingTasks.slice(0, 5).map((task) => (
                  <tr key={`${task.room}-${task.task}`}>
                    <td className="font-semibold">{task.room}</td>
                    <td>{task.task}</td>
                    <td className="text-ink-600">{task.assignee}</td>
                    <td>
                      <Pill tone={statusTone(task.status)}>{task.status}</Pill>
                    </td>
                    <td className="num text-ink-600">{task.minutes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Assign arrivals', href: '/app/front-desk', note: `${arrivals.filter((arrival) => arrival.room === '—').length} rooms to assign` },
          { label: 'Review rates', href: '/app/rates', note: '1 parity warning' },
          { label: 'Check banquet pipeline', href: '/app/banquets', note: '5 events this week' },
          { label: 'Owner pack', href: '/app/owner', note: 'MTD pack ready' },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="group rounded-xl border border-line bg-white p-4 hover:border-brand-600">
            <p className="text-[13px] font-semibold text-brand-900">{item.label}</p>
            <p className="mt-1 text-[11px] text-ink-300">{item.note}</p>
            <span className="mt-3 block text-[11px] font-semibold text-brand-600 group-hover:text-accent-500">Open →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
