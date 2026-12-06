import { Card, Kpi, PageHeader, Pill, Progress, compactMoney, money, statusTone } from '@/components/app-ui';
import { invoices, plLines } from '@/lib/demo';

const paymentsDue = [
  { supplier: 'FreshRoute Produce', amount: 84600, due: '07 Dec' },
  { supplier: 'Metro Linen', amount: 128000, due: '08 Dec' },
  { supplier: 'CleanCo Chemicals', amount: 41200, due: '10 Dec' },
  { supplier: 'Elektra Maintenance', amount: 38500, due: '12 Dec' },
];

export default function FinancePage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Finance"
        description="Departmental P&L, receivables, payables and the month-end close, on the same ledger as the night audit."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Chart of accounts
            </button>
            <button type="button" className="rounded-lg bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700">
              Close November
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Revenue MTD" value="₹ 93.16L" delta="+3.6%" note="vs budget" />
        <Kpi label="GOP" value="₹ 38.56L" delta="41.4%" note="margin" />
        <Kpi label="Receivables" value="₹ 6.42L" delta="₹ 1.48L overdue" note="4 accounts" accent="negative" />
        <Kpi label="Payables due" value="₹ 2.92L" delta="7 days" note="12 suppliers" accent="neutral" />
        <Kpi label="Cash position" value="₹ 18.4L" delta="+₹ 2.1L" note="all accounts" />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Departmental P&L" subtitle="Month-to-date, actual against budget">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>USALI line</th>
                  <th className="num">Actual</th>
                  <th className="num">Budget</th>
                  <th className="num">Variance</th>
                  <th className="num">Var %</th>
                  <th className="w-28">Achieved</th>
                </tr>
              </thead>
              <tbody>
                {plLines.map((line) => {
                  const variance = line.actual - line.budget;
                  const variancePct = (variance / line.budget) * 100;
                  const strong = line.line.startsWith('Total') || line.line.includes('profit');
                  return (
                    <tr key={line.line} className={strong ? 'bg-surface-50 font-semibold' : undefined}>
                      <td>{line.line}</td>
                      <td className="num">{compactMoney(line.actual)}</td>
                      <td className="num text-ink-600">{compactMoney(line.budget)}</td>
                      <td className={`num ${variance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {variance >= 0 ? '+' : '−'}
                        {compactMoney(Math.abs(variance))}
                      </td>
                      <td className={`num ${variancePct >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {variancePct >= 0 ? '+' : ''}
                        {variancePct.toFixed(1)}%
                      </td>
                      <td>
                        <Progress value={Math.min(100, (line.actual / Math.max(line.actual, line.budget)) * 100)} tone={variance >= 0 ? 'accent' : 'warning'} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-5">
          <Card title="Month-end checklist" subtitle="November close">
            <ul className="divide-y divide-line">
              {[
                { task: 'Night audit complete', status: 'Done' },
                { task: 'Bank reconciliation', status: 'Done' },
                { task: 'City ledger review', status: '2 open' },
                { task: 'Inventory valuation', status: 'Pending' },
                { task: 'Payroll accrual', status: 'Done' },
                { task: 'Management accounts', status: 'Draft' },
              ].map((item) => (
                <li key={item.task} className="flex items-center justify-between gap-3 px-5 py-2.5 text-[12px]">
                  <span className={item.status === 'Pending' || item.status === 'Draft' ? 'text-ink-600' : 'text-ink-300'}>{item.task}</span>
                  <Pill tone={statusTone(item.status)}>{item.status}</Pill>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Payments due" subtitle="Next seven days">
            <ul className="divide-y divide-line">
              {paymentsDue.map((payment) => (
                <li key={payment.supplier} className="flex items-center justify-between gap-3 px-5 py-2.5">
                  <div>
                    <p className="text-[11px] font-medium text-brand-900">{payment.supplier}</p>
                    <p className="text-[10px] text-ink-300">Due {payment.due}</p>
                  </div>
                  <span className="text-[12px] font-semibold text-brand-900">{money(payment.amount)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <Card title="Receivables and invoices" subtitle="Guest, corporate and channel accounts" action={<Pill tone="neutral">₹ 6.42L open</Pill>}>
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Account</th>
                <th>Issued</th>
                <th>Due</th>
                <th className="num">Amount</th>
                <th>Ageing</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="font-semibold text-brand-900">{invoice.id}</td>
                  <td>{invoice.account}</td>
                  <td className="text-ink-600">{invoice.issued}</td>
                  <td className="text-ink-600">{invoice.due}</td>
                  <td className="num">{money(invoice.amount)}</td>
                  <td className="text-[11px] text-ink-600">
                    {invoice.status === 'Overdue' ? '31+ days' : invoice.status === 'Paid' ? '—' : '0–30 days'}
                  </td>
                  <td><Pill tone={statusTone(invoice.status)}>{invoice.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card title="Tax and statutory" subtitle="Filings and reconciliations">
          <ul className="divide-y divide-line text-[12px]">
            {[
              { label: 'GST return, November', status: 'Filed' },
              { label: 'TDS payment, November', status: 'Filed' },
              { label: 'Service charge distribution', status: 'Due 10 Dec' },
              { label: 'Tourism tax, December', status: 'Accruing' },
            ].map((item) => (
              <li key={item.label} className="flex items-center justify-between gap-3 px-5 py-3">
                <span className="text-ink-600">{item.label}</span>
                <Pill tone={item.status === 'Filed' ? 'success' : 'warning'}>{item.status}</Pill>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="lg:col-span-2" title="Cost control" subtitle="Where the variance is coming from">
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            {[
              { label: 'Food cost', value: '31.2%', target: '30.0%', note: '+1.2 pts · seafood pricing', tone: 'warning' as const },
              { label: 'Beverage cost', value: '22.8%', target: '24.0%', note: '−1.2 pts · better mix', tone: 'success' as const },
              { label: 'Labour cost', value: '27.4%', target: '28.0%', note: '−0.6 pts · roster discipline', tone: 'success' as const },
              { label: 'Utilities per room', value: '₹ 1,184', target: '₹ 1,250', note: '−5.3% · HVAC schedule', tone: 'success' as const },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-line p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-ink-600">{item.label}</p>
                  <Pill tone={item.tone}>{item.value}</Pill>
                </div>
                <p className="mt-1.5 text-[10px] text-ink-300">Target {item.target} · {item.note}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
