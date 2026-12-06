import { Card, Kpi, PageHeader, Pill, Progress, compactMoney } from '@/components/app-ui';
import { banquetEvents } from '@/lib/demo';

const pipeline = [
  { stage: 'Enquiry', count: 6, value: 1420000 },
  { stage: 'Proposal', count: 4, value: 1860000 },
  { stage: 'Hold', count: 3, value: 2140000 },
  { stage: 'Confirmed', count: 8, value: 3860000 },
];

const venues = [
  { name: 'Grand Ballroom', capacity: 420, booked: 12, available: 3 },
  { name: 'Hall B', capacity: 180, booked: 9, available: 5 },
  { name: 'Terrace', capacity: 120, booked: 7, available: 8 },
  { name: 'Lawn', capacity: 500, booked: 6, available: 9 },
];

export default function BanquetsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Banquets and events"
        description="Enquiry pipeline, venue availability, costed proposals and event orders for the sales and catering team."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Venue calendar
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New enquiry
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Confirmed value" value="₹ 38.6L" delta="+18%" note="this month" />
        <Kpi label="Open pipeline" value="₹ 54.2L" delta="13 enquiries" note="weighted" accent="neutral" />
        <Kpi label="Conversion" value="62%" delta="+5 pts" note="enquiry to confirm" />
        <Kpi label="Events this week" value="5" delta="2 weddings" note="1,130 pax" accent="neutral" />
        <Kpi label="Average event" value="₹ 4.8L" delta="+₹ 32,000" note="vs last quarter" />
      </div>

      <Card title="Pipeline" subtitle="Value by stage, with the next action visible" action={<Pill tone="info">21 live</Pill>}>
        <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-4">
          {pipeline.map((stage) => (
            <div key={stage.stage} className="rounded-lg border border-line bg-surface-50/60 p-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-300">{stage.stage}</p>
                <span className="text-[12px] font-bold text-brand-900">{stage.count}</span>
              </div>
              <p className="mt-2 text-[16px] font-extrabold text-brand-900">{compactMoney(stage.value)}</p>
              <div className="mt-2"><Progress value={(stage.value / 3860000) * 100} tone={stage.stage === 'Confirmed' ? 'accent' : 'brand'} /></div>
              <p className="mt-2 text-[10px] text-ink-300">
                {stage.stage === 'Enquiry' ? 'Qualify by 08 Dec' : stage.stage === 'Proposal' ? 'Follow up in 2 days' : stage.stage === 'Hold' ? 'Deposit due' : 'Event orders issued'}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Events" subtitle="Confirmed and in-flight events">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Venue</th>
                  <th>Date</th>
                  <th className="num">Pax</th>
                  <th className="num">Value</th>
                  <th>Status</th>
                  <th>Owner</th>
                </tr>
              </thead>
              <tbody>
                {banquetEvents.map((event) => (
                  <tr key={event.name}>
                    <td className="max-w-[240px] font-semibold text-brand-900">{event.name}</td>
                    <td className="text-ink-600">{event.venue}</td>
                    <td className="whitespace-nowrap">{event.date}</td>
                    <td className="num">{event.pax}</td>
                    <td className="num">{compactMoney(event.value)}</td>
                    <td>
                      <Pill tone={event.status === 'Confirmed' ? 'success' : event.status === 'Proposal' ? 'info' : 'warning'}>
                        {event.status}
                      </Pill>
                    </td>
                    <td className="text-ink-600">{event.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Venue utilisation" subtitle="December">
          <ul className="divide-y divide-line">
            {venues.map((venue) => (
              <li key={venue.name} className="px-5 py-3.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-brand-900">{venue.name}</span>
                  <span className="text-ink-300">{venue.capacity} pax</span>
                </div>
                <div className="mt-2"><Progress value={(venue.booked / (venue.booked + venue.available)) * 100} /></div>
                <p className="mt-1.5 text-[10px] text-ink-300">
                  {venue.booked} dates booked · {venue.available} available
                </p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Next event orders" subtitle="What the kitchen and banquet team execute">
          <ul className="divide-y divide-line">
            {[
              { name: 'Northbridge partner meet', date: '10 Dec · 19:00', detail: 'Grand Ballroom · 240 pax · plated dinner · AV and stage', status: 'BEO issued' },
              { name: 'Sunrise Logistics conference', date: '11 Dec · 09:00', detail: 'Hall B · 90 pax · theatre · working lunch', status: 'BEO issued' },
              { name: 'Kapoor wedding reception', date: '12 Dec · 18:30', detail: 'Lawn + Ballroom · 420 pax · buffet · live counters', status: 'Menu locked' },
            ].map((order) => (
              <li key={order.name} className="px-5 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-semibold text-brand-900">{order.name}</p>
                    <p className="mt-0.5 text-[11px] text-ink-300">{order.date}</p>
                  </div>
                  <Pill tone="success">{order.status}</Pill>
                </div>
                <p className="mt-1 text-[11px] text-ink-600">{order.detail}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Departmental handoffs" subtitle="For the next seven days">
          <div className="grid gap-3 p-5 sm:grid-cols-2">
            {[
              { team: 'Kitchen', task: 'Tasting for Kapoor wedding', due: '08 Dec', tone: 'warning' as const },
              { team: 'Housekeeping', task: 'Banquet linen stock check', due: '09 Dec', tone: 'info' as const },
              { team: 'Engineering', task: 'Stage and AV setup, Hall B', due: '10 Dec', tone: 'neutral' as const },
              { team: 'Finance', task: 'Deposit invoice, Agarwal sangeet', due: '07 Dec', tone: 'danger' as const },
            ].map((item) => (
              <div key={item.task} className="rounded-lg border border-line p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-300">{item.team}</p>
                  <Pill tone={item.tone}>{item.due}</Pill>
                </div>
                <p className="mt-1.5 text-[12px] font-medium text-brand-900">{item.task}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
