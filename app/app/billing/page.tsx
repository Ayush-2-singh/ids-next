import { Card, Kpi, PageHeader, Pill, money, statusTone } from '@/components/app-ui';
import { folios } from '@/lib/demo';

const folioLines = [
  { date: '06 Dec', description: 'Room 412 · Deluxe King · night 1', department: 'Rooms', amount: 7800 },
  { date: '06 Dec', description: 'Meridian Kitchen · dinner, 2 covers', department: 'F&B', amount: 4200 },
  { date: '07 Dec', description: 'Room 412 · Deluxe King · night 2', department: 'Rooms', amount: 7800 },
  { date: '07 Dec', description: 'Anniversary cake and sparkling water', department: 'F&B', amount: 1800 },
  { date: '07 Dec', description: 'Spa · couple ritual 60 min', department: 'Spa', amount: 6800 },
  { date: '08 Dec', description: 'Room 412 · Deluxe King · night 3', department: 'Rooms', amount: 7800 },
];

const payments = [
  { date: '03 Dec', method: 'Card · Visa ****4128', reference: 'PAY-77104', amount: 18800 },
];

export default function BillingPage() {
  const total = folioLines.reduce((sum, line) => sum + line.amount, 0);
  const paid = payments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Billing and folios"
        description="Guest, city-ledger and event folios with split billing, deposits, tax invoices and the nightly trial balance."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Cashier shift close
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New folio
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Open folios" value="8" delta="3 departing" note="today" accent="neutral" />
        <Kpi label="Guest balances" value="₹ 1.92L" delta="+₹ 18,400" note="since 06:00" accent="neutral" />
        <Kpi label="City ledger" value="₹ 1.48L" delta="1 over limit" note="Sunrise Logistics" accent="negative" />
        <Kpi label="Settled today" value="₹ 3.11L" delta="+12%" note="vs yesterday" />
        <Kpi label="Night audit" value="Not run" delta="06 Dec" note="scheduled 23:30" accent="neutral" />
      </div>

      <Card title="Folios" subtitle="Open, settled and city-ledger accounts" action={<Pill tone="neutral">8 accounts</Pill>}>
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Folio</th>
                <th>Guest or account</th>
                <th>Room</th>
                <th>Opened</th>
                <th className="num">Charges</th>
                <th className="num">Payments</th>
                <th className="num">Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {folios.map((folio) => (
                <tr key={folio.id} className={folio.id === 'F-8841' ? 'bg-teal-50/40' : undefined}>
                  <td className="font-semibold text-brand-900">{folio.id}</td>
                  <td>{folio.guest}</td>
                  <td>{folio.room}</td>
                  <td className="text-ink-600">{folio.opened}</td>
                  <td className="num">{money(folio.charges)}</td>
                  <td className="num text-ink-600">{money(folio.payments)}</td>
                  <td className={`num ${folio.balance > 0 ? 'font-semibold' : 'text-ink-300'}`}>
                    {folio.balance > 0 ? money(folio.balance) : '—'}
                  </td>
                  <td><Pill tone={statusTone(folio.status)}>{folio.status}</Pill></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Folio F-8841 · Aarav Mehta"
          subtitle="Room 412 · 06–09 Dec · Deluxe King"
          action={
            <div className="flex gap-2">
              <button type="button" className="rounded-lg border border-line px-3 py-1.5 text-[11px] font-semibold text-brand-900">
                Email invoice
              </button>
              <button type="button" className="rounded-lg bg-brand-900 px-3 py-1.5 text-[11px] font-semibold text-white">
                Post payment
              </button>
            </div>
          }
        >
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Department</th>
                  <th className="num">Amount</th>
                </tr>
              </thead>
              <tbody>
                {folioLines.map((line) => (
                  <tr key={line.description}>
                    <td className="whitespace-nowrap text-ink-600">{line.date}</td>
                    <td>{line.description}</td>
                    <td className="text-ink-600">{line.department}</td>
                    <td className="num">{money(line.amount)}</td>
                  </tr>
                ))}
                <tr className="bg-surface-50 font-semibold">
                  <td colSpan={3}>Total charges</td>
                  <td className="num">{money(total)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="border-t border-line px-5 py-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-ink-300">
              <span>Payments</span>
              <span>Balance</span>
            </div>
            {payments.map((payment) => (
              <div key={payment.reference} className="mt-2 flex items-center justify-between gap-3 text-[12px]">
                <span className="text-ink-600">
                  {payment.date} · {payment.method} · {payment.reference}
                </span>
                <span className="font-semibold text-emerald-600">− {money(payment.amount)}</span>
              </div>
            ))}
            <div className="mt-4 flex items-center justify-between rounded-lg bg-brand-900 px-4 py-3 text-white">
              <span className="text-[12px] font-medium">Amount due at departure</span>
              <span className="text-[16px] font-extrabold">{money(total - paid)}</span>
            </div>
          </div>
        </Card>

        <div className="space-y-5">
          <Card title="Night audit" subtitle="Business date 06 Dec 2026">
            <ul className="divide-y divide-line text-[12px]">
              {[
                { step: 'Room and tax posting', status: 'Ready', tone: 'success' as const },
                { step: 'No-show processing', status: '1 pending', tone: 'warning' as const },
                { step: 'Cashier reconciliation', status: '2 shifts', tone: 'info' as const },
                { step: 'Trial balance', status: 'Balanced', tone: 'success' as const },
                { step: 'City ledger transfer', status: 'Ready', tone: 'success' as const },
              ].map((item) => (
                <li key={item.step} className="flex items-center justify-between gap-3 px-5 py-3">
                  <span className="text-ink-600">{item.step}</span>
                  <Pill tone={item.tone}>{item.status}</Pill>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-4">
              <button type="button" className="w-full rounded-lg bg-brand-900 px-3 py-2 text-[11px] font-semibold text-white">
                Start night audit
              </button>
              <p className="mt-2 text-center text-[10px] text-ink-300">Locks the business date until complete.</p>
            </div>
          </Card>

          <Card title="Tax and compliance" subtitle="Invoice settings for this property">
            <dl className="space-y-3 p-5 text-[11px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">GSTIN</dt>
                <dd className="text-ink-600">29AABCM1234D1Z5</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">Room tax</dt>
                <dd className="text-ink-600">12% below ₹ 7,500 · 18% above</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">F&B service charge</dt>
                <dd className="text-ink-600">5%, distributable</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">Invoice series</dt>
                <dd className="text-ink-600">BLR/2026-27/</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>
    </div>
  );
}
