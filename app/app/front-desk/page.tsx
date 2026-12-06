import Link from 'next/link';
import { Card, Kpi, PageHeader, Pill, money, statusTone } from '@/components/app-ui';
import { reservations } from '@/lib/demo';

const arrivals = reservations.filter((reservation) => reservation.status === 'Arriving');
const departures = reservations.filter((reservation) => reservation.status === 'Departing');
const inHouse = reservations.filter((reservation) => reservation.status === 'In-house');

export default function FrontDeskPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Front desk"
        description="Arrivals, departures and in-house guests for the current shift. The desk shares one record with housekeeping and billing."
        actions={
          <>
            <Link href="/app/rooms" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Room plan
            </Link>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              Walk-in check-in
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Arrivals" value="27" delta="12 roomed" note="15 to assign" />
        <Kpi label="Departures" value="19" delta="7 settled" note="12 open folios" accent="neutral" />
        <Kpi label="In-house" value="125" delta="41 profiles" note="6 VIP" accent="neutral" />
        <Kpi label="Walk-ins" value="4" delta="2 waiting" note="average 4 min" accent="neutral" />
        <Kpi label="Desk queue" value="0" delta="Clear" note="last checked 13:58" />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card
          title="Arriving today"
          subtitle="Assign a clean room before the guest reaches the desk"
          action={<Pill tone="info">{arrivals.length} shown</Pill>}
        >
          <ul className="divide-y divide-line">
            {arrivals.map((arrival) => (
              <li key={arrival.id} className="px-5 py-3.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-semibold text-brand-900">{arrival.guest}</p>
                    <p className="mt-0.5 text-[11px] text-ink-300">
                      {arrival.id} · {arrival.type} · {arrival.nights} nights · {arrival.channel}
                    </p>
                    {arrival.note && <p className="mt-1 text-[11px] text-amber-700">{arrival.note}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-line px-2 py-1 text-[11px] font-semibold text-ink-600">
                      {arrival.room === '—' ? 'No room' : `Room ${arrival.room}`}
                    </span>
                    <Pill tone={arrival.room === '—' ? 'warning' : 'success'}>
                      {arrival.room === '—' ? 'Assign' : 'Ready'}
                    </Pill>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-5">
          <Card title="Departing today" subtitle="Check the folio before releasing the room" action={<Pill tone="warning">{departures.length}</Pill>}>
            <ul className="divide-y divide-line">
              {departures.map((departure) => (
                <li key={departure.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div>
                    <p className="text-[13px] font-semibold text-brand-900">{departure.guest}</p>
                    <p className="mt-0.5 text-[11px] text-ink-300">
                      Room {departure.room} · {departure.channel}
                    </p>
                  </div>
                  <Pill tone={departure.balance === 0 ? 'success' : 'warning'}>
                    {departure.balance === 0 ? 'Settled' : `${money(departure.balance)} due`}
                  </Pill>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Desk notes" subtitle="Shift handover">
            <ul className="space-y-2.5 p-5 text-[12px] leading-relaxed text-ink-600">
              <li className="rounded-lg bg-surface-50 p-3">
                <span className="font-semibold text-brand-900">VIP arrival:</span> Helena Costa, 07 Dec, 5 nights. Spa package, late
                dinner, airport pickup at 18:40.
              </li>
              <li className="rounded-lg bg-surface-50 p-3">
                <span className="font-semibold text-brand-900">Group:</span> Sunrise Logistics rooming list expected by 08 Dec. Hold
                201–208.
              </li>
              <li className="rounded-lg bg-surface-50 p-3">
                <span className="font-semibold text-brand-900">Engineering:</span> Room 206 out of order until 16:00. Do not assign.
              </li>
            </ul>
          </Card>
        </div>
      </div>

      <Card title="In-house guests" subtitle="125 rooms occupied · balances visible to the desk" action={<span className="text-[11px] text-ink-300">Sorted by room</span>}>
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Room</th>
                <th>Guest</th>
                <th>Stay</th>
                <th>Channel</th>
                <th>Status</th>
                <th className="num">Balance</th>
                <th>Desk action</th>
              </tr>
            </thead>
            <tbody>
              {inHouse.map((guest) => (
                <tr key={guest.id}>
                  <td className="font-semibold">{guest.room}</td>
                  <td>{guest.guest}</td>
                  <td className="whitespace-nowrap text-ink-600">
                    {guest.arrival} → {guest.departure}
                  </td>
                  <td className="text-ink-600">{guest.channel}</td>
                  <td>
                    <Pill tone={statusTone(guest.status)}>{guest.status}</Pill>
                  </td>
                  <td className={`num ${guest.balance > 0 ? 'font-semibold' : 'text-ink-300'}`}>
                    {guest.balance > 0 ? money(guest.balance) : '—'}
                  </td>
                  <td className="text-[11px] font-medium text-brand-600">
                    {guest.balance > 0 ? 'Review folio' : 'Extend / move'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
