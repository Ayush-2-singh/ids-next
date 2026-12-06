import { Card, Kpi, PageHeader, Pill, Progress, compactMoney, statusTone } from '@/components/app-ui';
import { channels } from '@/lib/demo';

const totals = channels.reduce(
  (sum, channel) => ({
    bookings: sum.bookings + channel.bookings,
    revenue: sum.revenue + channel.revenue,
  }),
  { bookings: 0, revenue: 0 },
);

export default function ChannelsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Channels"
        description="Distribution health across OTAs, GDS and the direct booking engine, with rate parity and mapping checks."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Sync log
            </button>
            <button type="button" className="rounded-lg bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700">
              Force full sync
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Channel bookings" value={String(totals.bookings)} delta="+8" note="this week" />
        <Kpi label="Channel revenue" value={compactMoney(totals.revenue)} delta="+6.4%" note="this week" />
        <Kpi label="Commission cost" value="₹ 82,400" delta="13.4% of revenue" note="this week" accent="neutral" />
        <Kpi label="Direct share" value="38%" delta="+3 pts" note="of room nights" />
        <Kpi label="Sync issues" value="1" delta="Agoda lagging" note="42 min" accent="negative" />
      </div>

      <Card title="Channel performance" subtitle="Last seven days, room nights and revenue" action={<Pill tone="neutral">6 connected</Pill>}>
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Channel</th>
                <th>Type</th>
                <th className="num">Commission</th>
                <th className="num">Bookings</th>
                <th className="num">Revenue</th>
                <th className="num">Net revenue</th>
                <th>Sync</th>
                <th>Last update</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((channel) => {
                const commissionRate = Number.parseInt(channel.commission, 10) / 100;
                return (
                  <tr key={channel.name}>
                    <td className="font-semibold text-brand-900">{channel.name}</td>
                    <td className="text-ink-600">{channel.type}</td>
                    <td className="num">{channel.commission}</td>
                    <td className="num">{channel.bookings}</td>
                    <td className="num">{compactMoney(channel.revenue)}</td>
                    <td className="num text-ink-600">{compactMoney(Math.round(channel.revenue * (1 - commissionRate)))}</td>
                    <td><Pill tone={statusTone(channel.sync)}>{channel.sync}</Pill></td>
                    <td className="whitespace-nowrap text-[11px] text-ink-300">{channel.last}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Mapping health" subtitle="Room types and rate plans mapped to each channel">
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {[
              { name: 'Booking.com', rooms: '4 of 4 room types', rates: '9 of 9 plans', value: 100 },
              { name: 'Expedia', rooms: '4 of 4 room types', rates: '8 of 9 plans', value: 92 },
              { name: 'MakeMyTrip', rooms: '4 of 4 room types', rates: '9 of 9 plans', value: 100 },
              { name: 'Agoda', rooms: '3 of 4 room types', rates: '7 of 9 plans', value: 78 },
            ].map((channel) => (
              <div key={channel.name} className="rounded-lg border border-line p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-brand-900">{channel.name}</p>
                  <Pill tone={channel.value === 100 ? 'success' : 'warning'}>{channel.value}%</Pill>
                </div>
                <p className="mt-1 text-[11px] text-ink-300">{channel.rooms}</p>
                <p className="text-[11px] text-ink-300">{channel.rates}</p>
                <div className="mt-2"><Progress value={channel.value} tone={channel.value === 100 ? 'accent' : 'warning'} /></div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Parity watch" subtitle="Today’s checks">
          <ul className="divide-y divide-line">
            <li className="px-5 py-3.5">
              <Pill tone="danger">Parity breach</Pill>
              <p className="mt-1.5 text-[12px] font-semibold text-brand-900">Agoda · Deluxe King · 11 Dec</p>
              <p className="mt-1 text-[11px] text-ink-600">Selling ₹ 8,832 against a ₹ 9,200 BAR. 4% below.</p>
            </li>
            <li className="px-5 py-3.5">
              <Pill tone="warning">Mapping gap</Pill>
              <p className="mt-1.5 text-[12px] font-semibold text-brand-900">Agoda · Club Suite</p>
              <p className="mt-1 text-[11px] text-ink-600">No room type mapping. Inventory is not being sent.</p>
            </li>
            <li className="px-5 py-3.5">
              <Pill tone="success">Clean</Pill>
              <p className="mt-1.5 text-[12px] font-semibold text-brand-900">Direct, Expedia, MakeMyTrip</p>
              <p className="mt-1 text-[11px] text-ink-600">Rates and inventory match the public BAR.</p>
            </li>
          </ul>
        </Card>
      </div>

      <Card title="Sync activity" subtitle="Most recent messages">
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Channel</th>
                <th>Direction</th>
                <th>Message</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-ink-600">13:58:04</td>
                <td>Booking.com</td>
                <td>Outbound</td>
                <td>Rates and availability · 07–13 Dec</td>
                <td><Pill tone="success">Accepted</Pill></td>
              </tr>
              <tr>
                <td className="text-ink-600">13:57:22</td>
                <td>Expedia</td>
                <td>Outbound</td>
                <td>Rates and availability · 07–13 Dec</td>
                <td><Pill tone="success">Accepted</Pill></td>
              </tr>
              <tr>
                <td className="text-ink-600">13:12:40</td>
                <td>Agoda</td>
                <td>Inbound</td>
                <td>Reservation AGD-77128 · 2 nights</td>
                <td><Pill tone="success">Imported</Pill></td>
              </tr>
              <tr>
                <td className="text-ink-600">13:10:02</td>
                <td>Agoda</td>
                <td>Outbound</td>
                <td>Rate push · Club Suite mapping missing</td>
                <td><Pill tone="danger">Rejected</Pill></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
