import { Bars, Card, Donut, Kpi, PageHeader, Pill, compactMoney, money } from '@/components/app-ui';
import { channels, monthSeries, segmentMix, topReports } from '@/lib/demo';

export default function ReportsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Reports"
        description="The nightly flash, management reports and scheduled exports, built from the same ledger that closes the day."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Report builder
            </button>
            <button type="button" className="rounded-lg bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700">
              Export pack
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Occupancy" value="84.2%" delta="+6.1 pts" note="vs last week" />
        <Kpi label="ADR" value="₹ 7,420" delta="+3.1%" note="vs last week" />
        <Kpi label="RevPAR" value="₹ 6,248" delta="+8.4%" note="vs last week" />
        <Kpi label="GOP" value="₹ 38.56L" delta="41.4%" note="MTD margin" />
        <Kpi label="TRevPAR" value="₹ 8,140" delta="+5.9%" note="total revenue" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="RevPAR trend" subtitle="Six months to December">
          <div className="p-5">
            <Bars
              data={monthSeries.map((month, index) => ({ label: month.month, value: month.revpar, highlight: index === monthSeries.length - 1 }))}
              height={170}
              format={(value) => money(value)}
            />
          </div>
        </Card>

        <Card title="Segment mix" subtitle="Room revenue this month">
          <div className="p-5">
            <Donut segments={segmentMix} centerValue="84%" centerLabel="Occupancy" size={140} />
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Report library" subtitle="Standard reports and scheduled deliveries" action={<Pill tone="info">6 reports</Pill>}>
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Report</th>
                  <th>Schedule</th>
                  <th>Owner</th>
                  <th>Last run</th>
                  <th>Delivery</th>
                </tr>
              </thead>
              <tbody>
                {topReports.map((report) => (
                  <tr key={report.name}>
                    <td className="font-medium">{report.name}</td>
                    <td className="text-ink-600">{report.schedule}</td>
                    <td className="text-ink-600">{report.owner}</td>
                    <td className="whitespace-nowrap text-[11px] text-ink-300">{report.last}</td>
                    <td><Pill tone="success">Email</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Channel contribution" subtitle="Revenue this week">
          <ul className="divide-y divide-line">
            {channels.map((channel) => (
              <li key={channel.name} className="flex items-center justify-between gap-3 px-5 py-3">
                <span className="text-[11px] text-ink-600">{channel.name}</span>
                <span className="text-[12px] font-semibold text-brand-900">{compactMoney(channel.revenue)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Daily flash" subtitle="Sunday, 6 December 2026" action={<Pill tone="success">Ready 07:00</Pill>}>
          <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
            {[
              { label: 'Rooms revenue', value: '₹ 3,08,400' },
              { label: 'F&B revenue', value: '₹ 1,10,600' },
              { label: 'Other revenue', value: '₹ 63,000' },
              { label: 'Occupancy', value: '84.2%' },
              { label: 'ADR', value: '₹ 7,420' },
              { label: 'RevPAR', value: '₹ 6,248' },
              { label: 'Arrivals / departures', value: '27 / 19' },
              { label: 'No-shows', value: '1' },
              { label: 'Complimentary rooms', value: '2' },
            ].map((item) => (
              <div key={item.label} className="bg-white p-4">
                <p className="text-[10px] uppercase tracking-wide text-ink-300">{item.label}</p>
                <p className="mt-1 text-[14px] font-bold text-brand-900">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Scheduled exports" subtitle="Automatic deliveries and formats">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Report</th>
                  <th>Format</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">GM and owners</td>
                  <td>Daily flash</td>
                  <td>PDF, Excel</td>
                  <td>07:00</td>
                  <td><Pill tone="success">Active</Pill></td>
                </tr>
                <tr>
                  <td className="font-medium">Finance shared inbox</td>
                  <td>Trial balance</td>
                  <td>Excel</td>
                  <td>23:45</td>
                  <td><Pill tone="success">Active</Pill></td>
                </tr>
                <tr>
                  <td className="font-medium">Tally Prime</td>
                  <td>Revenue journal</td>
                  <td>XML</td>
                  <td>00:15</td>
                  <td><Pill tone="warning">Needs mapping</Pill></td>
                </tr>
                <tr>
                  <td className="font-medium">Regional office</td>
                  <td>Portfolio roll-up</td>
                  <td>PDF</td>
                  <td>Mon 08:00</td>
                  <td><Pill tone="success">Active</Pill></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
