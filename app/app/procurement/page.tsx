import { Card, Kpi, PageHeader, Pill, Progress, money, statusTone } from '@/components/app-ui';
import { purchaseOrders, stockAlerts } from '@/lib/demo';

const suppliers = [
  { name: 'FreshRoute Produce', category: 'Fruit and vegetables', onTime: 96, quality: 4.6, spend: 284000 },
  { name: 'Metro Linen', category: 'Linen and laundry', onTime: 91, quality: 4.4, spend: 312000 },
  { name: 'CleanCo Chemicals', category: 'Cleaning supplies', onTime: 98, quality: 4.7, spend: 96400 },
  { name: 'Bluewave Seafood', category: 'Seafood', onTime: 87, quality: 4.2, spend: 226000 },
];

export default function ProcurementPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Procurement"
        description="Purchase requests, approvals, purchase orders and receiving, with stock levels shared by kitchen, housekeeping and engineering."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Supplier directory
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New purchase order
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Open purchase orders" value="12" delta="2 awaiting approval" note="₹ 3.86L" accent="neutral" />
        <Kpi label="Spend MTD" value="₹ 8.42L" delta="+2.1%" note="vs budget" accent="neutral" />
        <Kpi label="Stock alerts" value="4" delta="2 critical" note="below par" accent="negative" />
        <Kpi label="On-time delivery" value="93%" delta="+1.2 pts" note="30-day average" />
        <Kpi label="Invoice matching" value="3 exceptions" delta="price variance" note="this week" accent="neutral" />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Purchase orders" subtitle="Raised this week" action={<Pill tone="warning">2 approvals</Pill>}>
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>PO</th>
                  <th>Supplier</th>
                  <th className="num">Items</th>
                  <th className="num">Value</th>
                  <th>Delivery</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {purchaseOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-semibold text-brand-900">{order.id}</td>
                    <td>{order.supplier}</td>
                    <td className="num">{order.items}</td>
                    <td className="num">{money(order.value)}</td>
                    <td className="whitespace-nowrap text-ink-600">{order.delivery}</td>
                    <td><Pill tone={statusTone(order.status)}>{order.status}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Awaiting your approval" subtitle="Requests above the store limit">
          <ul className="divide-y divide-line">
            {[
              { title: 'PO-1184 · FreshRoute Produce', value: 84600, by: 'Kitchen · Ramesh' },
              { title: 'PO-1187 · Bluewave Seafood', value: 96400, by: 'Kitchen · Ramesh' },
            ].map((item) => (
              <li key={item.title} className="px-5 py-4">
                <p className="text-[12px] font-semibold text-brand-900">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-ink-300">{item.by}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[13px] font-bold text-brand-900">{money(item.value)}</span>
                  <div className="flex gap-2">
                    <button type="button" className="rounded-md border border-line px-2.5 py-1 text-[10px] font-semibold text-ink-600">Reject</button>
                    <button type="button" className="rounded-md bg-brand-900 px-2.5 py-1 text-[10px] font-semibold text-white">Approve</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Stock below par" subtitle="Notify purchasing before the next service">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Store</th>
                  <th className="num">On hand</th>
                  <th className="num">Par</th>
                  <th>Level</th>
                </tr>
              </thead>
              <tbody>
                {stockAlerts.map((item) => (
                  <tr key={item.item}>
                    <td className="font-medium">{item.item}</td>
                    <td className="text-ink-600">{item.store}</td>
                    <td className="num">{item.onHand} {item.unit}</td>
                    <td className="num text-ink-600">{item.par}</td>
                    <td className="w-32">
                      <Progress value={(item.onHand / item.par) * 100} tone="warning" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Supplier scorecard" subtitle="Delivery reliability and quality">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Category</th>
                  <th className="num">On time</th>
                  <th className="num">Quality</th>
                  <th className="num">Spend MTD</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((supplier) => (
                  <tr key={supplier.name}>
                    <td className="font-medium">{supplier.name}</td>
                    <td className="text-ink-600">{supplier.category}</td>
                    <td className="num">
                      <span className={supplier.onTime >= 95 ? 'font-semibold text-emerald-600' : 'text-amber-700'}>{supplier.onTime}%</span>
                    </td>
                    <td className="num">★ {supplier.quality}</td>
                    <td className="num">{money(supplier.spend)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card title="Goods received today" subtitle="GRN against open purchase orders">
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>GRN</th>
                <th>PO</th>
                <th>Supplier</th>
                <th>Received by</th>
                <th className="num">Value</th>
                <th>Condition</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">GRN-4412</td>
                <td>PO-1186</td>
                <td>Metro Linen</td>
                <td>Store · Vinod</td>
                <td className="num">₹ 64,000</td>
                <td><Pill tone="warning">Part received</Pill></td>
              </tr>
              <tr>
                <td className="font-semibold">GRN-4413</td>
                <td>PO-1180</td>
                <td>FreshRoute Produce</td>
                <td>Store · Vinod</td>
                <td className="num">₹ 38,400</td>
                <td><Pill tone="success">Accepted</Pill></td>
              </tr>
              <tr>
                <td className="font-semibold">GRN-4414</td>
                <td>PO-1182</td>
                <td>CleanCo Chemicals</td>
                <td>Store · Vinod</td>
                <td className="num">₹ 21,800</td>
                <td><Pill tone="success">Accepted</Pill></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
