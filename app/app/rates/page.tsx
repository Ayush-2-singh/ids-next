import { Bars, Card, Kpi, Legend, PageHeader, Pill, money, statusTone } from '@/components/app-ui';
import { rateCalendar } from '@/lib/demo';

const demand = [
  { label: '07 Dec', value: 78 },
  { label: '08 Dec', value: 82 },
  { label: '09 Dec', value: 88 },
  { label: '10 Dec', value: 91 },
  { label: '11 Dec', value: 94 },
  { label: '12 Dec', value: 96 },
  { label: '13 Dec', value: 79 },
];

export default function RatesPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Rates and inventory"
        description="Sell rates by room type and date, with restrictions and derived plans that push to every connected channel."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Compare with last year
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              Push rates now
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="BAR, Deluxe King" value="₹ 7,800" delta="+4.0%" note="vs last week" />
        <Kpi label="Forecast occupancy" value="88%" delta="7-day average" note="on the books" />
        <Kpi label="Rate parity" value="1 warning" delta="Agoda" note="11 Dec" accent="negative" />
        <Kpi label="Active restrictions" value="3" delta="2 min-stay" note="1 closed" accent="neutral" />
        <Kpi label="Pickup today" value="+12 rooms" delta="+₹ 84,600" note="revenue" />
      </div>

      <Card
        title="Rate calendar"
        subtitle="Public rates per room type, next seven days"
        action={
          <Legend
            items={[
              { label: 'Under 85% occupancy', color: '#e4e7ec' },
              { label: '85–93%', color: '#f0a93b' },
              { label: '94%+', color: '#00a3a1' },
            ]}
          />
        }
      >
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th className="num">Occupancy</th>
                <th className="num">Deluxe</th>
                <th className="num">Premier</th>
                <th className="num">Club Suite</th>
                <th className="num">Rooms left</th>
                <th>Restriction</th>
                <th>Push</th>
              </tr>
            </thead>
            <tbody>
              {rateCalendar.days.map((day) => (
                <tr key={day.date}>
                  <td>
                    <span className="font-semibold text-brand-900">{day.date}</span>
                    <span className="ml-2 text-[10px] text-ink-300">{day.day}</span>
                  </td>
                  <td className="num">
                    <span className={day.occ >= 94 ? 'font-semibold text-teal-700' : day.occ >= 85 ? 'font-semibold text-amber-700' : 'text-ink-600'}>
                      {day.occ}%
                    </span>
                  </td>
                  <td className="num">{money(day.deluxe)}</td>
                  <td className="num">{money(day.premier)}</td>
                  <td className="num">{money(day.suite)}</td>
                  <td className="num">{day.avail}</td>
                  <td>
                    <span className={day.restriction === 'Closed' || day.restriction === 'CTA' ? 'text-[11px] font-semibold text-rose-600' : 'text-[11px] text-ink-600'}>
                      {day.restriction}
                    </span>
                  </td>
                  <td><Pill tone="success">Synced</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-line px-5 py-3 text-[11px] text-ink-300">
          Rates are per room per night, exclusive of taxes. Changes push to channels within 60 seconds.
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Demand and pickup" subtitle="Occupancy on the books for the next seven nights">
          <div className="p-5">
            <Bars data={demand.map((item, index) => ({ ...item, highlight: index === 5 }))} height={170} format={(value) => `${value}%`} />
          </div>
        </Card>

        <Card title="Push status" subtitle="Last distribution run">
          <ul className="divide-y divide-line">
            {[
              { name: 'SiteMinder', status: 'Success', time: '13:58' },
              { name: 'Booking.com', status: 'Success', time: '13:58' },
              { name: 'Expedia', status: 'Success', time: '13:57' },
              { name: 'Agoda', status: 'Lagging', time: '13:12' },
              { name: 'Google Hotel Ads', status: 'Success', time: '13:55' },
            ].map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-3 px-5 py-3 text-[12px]">
                <span className="text-ink-600">{item.name}</span>
                <span className="flex items-center gap-2">
                  <span className="text-[10px] text-ink-300">{item.time}</span>
                  <Pill tone={statusTone(item.status)}>{item.status}</Pill>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Rate plans" subtitle="Plans, derivation and status">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Code</th>
                  <th>Type</th>
                  <th>Adjustment</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rateCalendar.ratePlans.map((plan) => (
                  <tr key={plan.code}>
                    <td className="font-medium">{plan.name}</td>
                    <td className="text-ink-600">{plan.code}</td>
                    <td className="text-ink-600">{plan.type}</td>
                    <td>{plan.adjusts}</td>
                    <td><Pill tone={plan.status === 'Active' ? 'success' : 'warning'}>{plan.status}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Parity and restrictions" subtitle="What is stopping a clean push">
          <ul className="divide-y divide-line">
            <li className="px-5 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-brand-900">Agoda below BAR</p>
                <Pill tone="danger">Parity</Pill>
              </div>
              <p className="mt-1 text-[11px] text-ink-600">Deluxe King on 11 Dec is 4% below the public rate. Ask the channel manager to re-push.</p>
            </li>
            <li className="px-5 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-brand-900">Weekend minimum stay</p>
                <Pill tone="warning">2-night min</Pill>
              </div>
              <p className="mt-1 text-[11px] text-ink-600">Applies to 11–12 Dec on all public plans. Corporate plans exempt.</p>
            </li>
            <li className="px-5 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold text-brand-900">Close-to-arrival</p>
                <Pill tone="warning">Same-day</Pill>
              </div>
              <p className="mt-1 text-[11px] text-ink-600">Direct booking engine closes at 22:00; front desk can still sell.</p>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
