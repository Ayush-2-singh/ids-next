import { Card, Kpi, PageHeader, Pill } from '@/components/app-ui';
import { guests, reservations } from '@/lib/demo';

const tierTone = (tier: string) => (tier === 'Platinum' ? 'brand' : tier === 'Gold' ? 'warning' : 'neutral');

export default function GuestsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Guests"
        description="One profile across rooms, dining, spa and events: preferences, consent, stay history and value."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Export profiles
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New guest profile
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Profiles" value="18,420" delta="+214" note="this month" />
        <Kpi label="Repeat guests" value="38%" delta="+2.4 pts" note="vs last year" />
        <Kpi label="VIP in-house" value="6" delta="2 arrivals" note="today" accent="neutral" />
        <Kpi label="Average stays" value="3.4" delta="+0.2" note="last 12 months" />
        <Kpi label="Lifetime value" value="₹ 86,400" delta="top decile" note="median guest" accent="neutral" />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Guest directory"
          subtitle="18,420 profiles · showing recent and in-house guests"
          action={
            <label className="relative block w-full sm:w-64">
              <span className="sr-only">Search guests</span>
              <input className="app-input" placeholder="Name, email or phone…" type="search" />
            </label>
          }
        >
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Tier</th>
                  <th>Contact</th>
                  <th>Country</th>
                  <th className="num">Stays</th>
                  <th className="num">Spend</th>
                  <th>Last stay</th>
                </tr>
              </thead>
              <tbody>
                {guests.map((guest) => (
                  <tr key={guest.name}>
                    <td>
                      <span className="font-semibold text-brand-900">{guest.name}</span>
                      <span className="mt-0.5 block max-w-[220px] truncate text-[10px] text-ink-300">{guest.note}</span>
                    </td>
                    <td>
                      <Pill tone={tierTone(guest.tier)}>{guest.tier}</Pill>
                    </td>
                    <td>
                      <span className="block text-[11px] text-ink-600">{guest.email}</span>
                      <span className="block text-[10px] text-ink-300">{guest.phone}</span>
                    </td>
                    <td className="text-ink-600">{guest.country}</td>
                    <td className="num">{guest.stays}</td>
                    <td className="num">₹ {(guest.spend / 1000).toFixed(1)}k</td>
                    <td className="whitespace-nowrap text-[11px] text-ink-600">{guest.last}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-5">
          <Card title="Profile snapshot" subtitle="Selected guest" action={<Pill tone="brand">Platinum</Pill>}>
            <div className="p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">AM</span>
                <div>
                  <p className="text-[15px] font-bold text-brand-900">Aarav Mehta</p>
                  <p className="text-[11px] text-ink-300">Bengaluru, India · guest since 2021</p>
                </div>
              </div>

              <dl className="mt-4 space-y-2 text-[11px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-300">Email</dt>
                  <dd className="text-right text-ink-600">aarav.mehta@example.com</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-300">Phone</dt>
                  <dd className="text-ink-600">+91 98200 11442</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-300">Stays / nights</dt>
                  <dd className="text-ink-600">14 / 42</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-300">Lifetime spend</dt>
                  <dd className="font-semibold text-brand-900">₹ 4,86,000</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-300">Consent</dt>
                  <dd className="text-ink-600">Marketing · email only</dd>
                </div>
              </dl>

              <div className="mt-4 rounded-lg bg-surface-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-300">Preferences</p>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-600">
                  High floor, feather-free pillows, late check-out. Anniversary cake on 7 December. No seafood.
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-300">Recent stays</p>
                <ul className="mt-2 space-y-2">
                  {[
                    { dates: '06–09 Dec 2026', detail: 'Deluxe King · in-house' },
                    { dates: '14–16 Aug 2026', detail: 'Premier King · ₹ 16,400' },
                    { dates: '02–04 May 2026', detail: 'Club Suite · ₹ 24,800' },
                  ].map((stay) => (
                    <li key={stay.dates} className="flex items-center justify-between gap-3 text-[11px]">
                      <span className="text-ink-600">{stay.dates}</span>
                      <span className="text-right text-ink-300">{stay.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <Card title="Segments" subtitle="Profiles by value and behaviour">
            <ul className="divide-y divide-line">
              {[
                { name: 'Platinum', value: '412', note: '12+ stays or ₹ 4L+ spend' },
                { name: 'Gold', value: '1,860', note: '5+ stays in 24 months' },
                { name: 'Corporate', value: '3,240', note: 'Company-linked profiles' },
                { name: 'Lapsed', value: '2,108', note: 'No stay in 18 months' },
              ].map((segment) => (
                <li key={segment.name} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div>
                    <p className="text-[12px] font-semibold text-brand-900">{segment.name}</p>
                    <p className="text-[10px] text-ink-300">{segment.note}</p>
                  </div>
                  <span className="text-[13px] font-bold text-brand-900">{segment.value}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card title="Arriving VIPs" subtitle="Flagged from the reservation and profile record">
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Guest</th>
                <th>Tier</th>
                <th>Arrival</th>
                <th>Room</th>
                <th>Preference</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reservations
                .filter((reservation) => reservation.status === 'Arriving')
                .slice(0, 4)
                .map((reservation) => (
                  <tr key={reservation.id}>
                    <td className="font-semibold">{reservation.guest}</td>
                    <td><Pill tone="brand">Gold</Pill></td>
                    <td>{reservation.arrival}, 14:00</td>
                    <td>{reservation.room === '—' ? 'To assign' : reservation.room}</td>
                    <td className="max-w-[240px] text-[11px] text-ink-600">{reservation.note ?? 'No noted preference'}</td>
                    <td><Pill tone="info">Welcome amenity</Pill></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
