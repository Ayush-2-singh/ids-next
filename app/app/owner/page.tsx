import { Bars, Card, Kpi, PageHeader, Pill, Progress, compactMoney, money } from '@/components/app-ui';
import { monthSeries, plLines, properties } from '@/lib/demo';

const portfolio = [
  { name: 'The Grand Meridian', city: 'Bengaluru', rooms: 148, occ: 84.2, adr: 7420, revpar: 6248, gop: 34.5, variance: 3.2 },
  { name: 'Palms Resort', city: 'Goa', rooms: 96, occ: 79.6, adr: 8920, revpar: 7100, gop: 38.1, variance: 6.4 },
  { name: 'Meridian Airport', city: 'Hyderabad', rooms: 64, occ: 76.1, adr: 5480, revpar: 4170, gop: 29.8, variance: -2.1 },
];

const distribution = [
  { label: 'Gross operating profit', value: 11840000, share: 100 },
  { label: 'Management fee (3.5%)', value: 414400, share: 3.5 },
  { label: 'FF&E reserve (4%)', value: 473600, share: 4 },
  { label: 'Property tax and insurance', value: 612000, share: 5.2 },
  { label: 'Distributable to owner', value: 10350000, share: 87.4 },
];

export default function OwnerPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Owner view"
        badge={<Pill tone="brand">Portfolio</Pill>}
        description="December month-to-date across three owned and managed properties. Figures are unaudited management accounts."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              December pack
            </button>
            <button type="button" className="rounded-lg bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700">
              Download owner pack (PDF)
            </button>
          </>
        }
      />

      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-brand-900 px-3 py-1.5 text-[11px] font-semibold text-white">All properties · 3</span>
        {properties.map((property) => (
          <span key={property.id} className="rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-ink-600">
            {property.name}
          </span>
        ))}
        <span className="ml-auto text-[11px] text-ink-300">MTD · 1–6 Dec 2026 · INR</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Portfolio revenue" value="₹ 3.42 Cr" delta="+5.1%" note="vs budget" />
        <Kpi label="GOP" value="₹ 1.18 Cr" delta="34.5% margin" note="+2.1 pts" />
        <Kpi label="RevPAR" value="₹ 5,980" delta="+7.2%" note="vs LY" />
        <Kpi label="Occupancy" value="81.4%" delta="+4.8 pts" note="vs LY" />
        <Kpi label="Guest satisfaction" value="8.9 / 10" delta="+0.3" note="1,284 reviews" />
      </div>

      <Card title="Property performance" subtitle="December month-to-date, consolidated at the same chart of accounts" action={<Pill tone="neutral">USALI mapping</Pill>}>
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Property</th>
                <th className="num">Rooms</th>
                <th className="num">Occupancy</th>
                <th className="num">ADR</th>
                <th className="num">RevPAR</th>
                <th className="num">GOP margin</th>
                <th className="num">vs budget</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((property) => (
                <tr key={property.name}>
                  <td>
                    <span className="font-semibold text-brand-900">{property.name}</span>
                    <span className="block text-[11px] text-ink-300">{property.city}</span>
                  </td>
                  <td className="num">{property.rooms}</td>
                  <td className="num">{property.occ}%</td>
                  <td className="num">{money(property.adr)}</td>
                  <td className="num">{money(property.revpar)}</td>
                  <td className="num">{property.gop}%</td>
                  <td className={`num font-semibold ${property.variance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {property.variance >= 0 ? '+' : ''}
                    {property.variance}%
                  </td>
                  <td>
                    <Pill tone={property.variance >= 0 ? 'success' : 'warning'}>
                      {property.variance >= 0 ? 'On track' : 'Watch'}
                    </Pill>
                  </td>
                </tr>
              ))}
              <tr className="bg-surface-50 font-semibold">
                <td>Portfolio total</td>
                <td className="num">308</td>
                <td className="num">81.4%</td>
                <td className="num">₹ 7,140</td>
                <td className="num">₹ 5,810</td>
                <td className="num">34.5%</td>
                <td className="num text-emerald-600">+3.2%</td>
                <td>
                  <Pill tone="success">On track</Pill>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Operating statement" subtitle="Month-to-date, all properties, actual against budget">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>USALI line</th>
                  <th className="num">Actual</th>
                  <th className="num">Budget</th>
                  <th className="num">Variance</th>
                  <th className="w-32">Share</th>
                </tr>
              </thead>
              <tbody>
                {plLines.map((line) => {
                  const variance = ((line.actual - line.budget) / line.budget) * 100;
                  const strong = line.line.startsWith('Total') || line.line.includes('profit');
                  return (
                    <tr key={line.line} className={strong ? 'bg-surface-50 font-semibold' : undefined}>
                      <td>{line.line}</td>
                      <td className="num">{compactMoney(line.actual)}</td>
                      <td className="num text-ink-600">{compactMoney(line.budget)}</td>
                      <td className={`num ${variance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {variance >= 0 ? '+' : ''}
                        {variance.toFixed(1)}%
                      </td>
                      <td>
                        <Progress value={Math.min(100, (line.actual / 9316000) * 100)} tone={variance >= 0 ? 'accent' : 'warning'} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Owner distribution" subtitle="Indicative, December MTD">
          <div className="space-y-3 p-5">
            {distribution.map((item, index) => (
              <div
                key={item.label}
                className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 ${
                  index === distribution.length - 1 ? 'bg-accent-100/60' : 'bg-surface-50'
                }`}
              >
                <span className="text-[11px] text-ink-600">{item.label}</span>
                <span className="text-[12px] font-bold text-brand-900">{compactMoney(item.value)}</span>
              </div>
            ))}
            <p className="pt-1 text-[11px] leading-relaxed text-ink-300">
              Management fee and FF&E reserve are calculated on gross operating revenue. Final distribution follows the
              management agreement and lender covenants.
            </p>
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="RevPAR trend" subtitle="Last seven months, portfolio">
          <div className="p-5">
            <Bars
              data={monthSeries.map((month, index) => ({ label: month.month, value: month.revpar, highlight: index === monthSeries.length - 1 }))}
              height={150}
              format={(value) => money(value)}
            />
          </div>
        </Card>

        <Card title="Decisions waiting on you">
          <ul className="divide-y divide-line">
            {[
              { title: '2027 capex budget', body: '₹ 2.4 Cr planned across three properties. Approval due 12 Dec.', tone: 'warning' as const },
              { title: 'Palms Resort rate strategy', body: 'Proposal to lift peak-season BAR by 6%. Revenue impact +₹ 18L.', tone: 'info' as const },
              { title: 'Hyderabad GM appointment', body: 'Three shortlisted candidates. Final panel on 9 Dec.', tone: 'neutral' as const },
            ].map((item) => (
              <li key={item.title} className="px-5 py-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12px] font-semibold text-brand-900">{item.title}</p>
                  <Pill tone={item.tone}>{item.tone === 'warning' ? 'Due soon' : item.tone === 'info' ? 'Review' : 'Open'}</Pill>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <p className="text-[11px] leading-relaxed text-ink-300">
        Illustrative owner reporting. A production workspace connects the same figures to the nightly ledger, the general
        ledger and the management agreement, and locks the pack once approved.
      </p>
    </div>
  );
}
