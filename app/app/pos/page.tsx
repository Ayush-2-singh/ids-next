import { Card, Kpi, PageHeader, Pill, Progress, money, statusTone } from '@/components/app-ui';
import { posOrders, posOutlets } from '@/lib/demo';

const menu = [
  { item: 'Butter chicken', category: 'Main course', sold: 42, price: 620, margin: 68 },
  { item: 'Truffle mushroom risotto', category: 'Main course', sold: 31, price: 740, margin: 61 },
  { item: 'Coorg pandi curry', category: 'Main course', sold: 26, price: 680, margin: 58 },
  { item: 'Basque cheesecake', category: 'Dessert', sold: 38, price: 320, margin: 74 },
  { item: 'Craft lager, 330 ml', category: 'Bar', sold: 54, price: 380, margin: 71 },
];

export default function PosPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Point of sale"
        description="Restaurant, bar, poolside and in-room dining. Charges posted to a room appear on the folio immediately."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Menu and prices
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              Open a table
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Covers today" value="390" delta="+9.4%" note="vs last week" />
        <Kpi label="Net sales" value="₹ 4.83L" delta="+6.1%" note="vs forecast" />
        <Kpi label="Average check" value="₹ 1,238" delta="+₹ 68" note="per cover" />
        <Kpi label="Open tabs" value="14" delta="2 room charges" note="₹ 24,600" accent="neutral" />
        <Kpi label="Voids and comps" value="₹ 3,240" delta="0.7% of sales" note="within policy" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {posOutlets.map((outlet) => (
          <div key={outlet.name} className="rounded-xl border border-line bg-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[13px] font-bold text-brand-900">{outlet.name}</p>
                <p className="mt-0.5 text-[11px] text-ink-300">{outlet.covers} covers · {outlet.openTabs} open tabs</p>
              </div>
              <Pill tone="neutral">POS</Pill>
            </div>
            <p className="mt-3 text-[20px] font-extrabold tracking-tight text-brand-900">{money(outlet.sales)}</p>
            <div className="mt-2"><Progress value={(outlet.sales / outlet.target) * 100} /></div>
            <p className="mt-2 text-[10px] text-ink-300">
              {Math.round((outlet.sales / outlet.target) * 100)}% of ₹ {outlet.target.toLocaleString('en-IN')} target · avg {money(outlet.avgCheck)}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Live orders" subtitle="Open and recently closed checks" action={<Pill tone="info">5 shown</Pill>}>
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Outlet</th>
                  <th>Table</th>
                  <th className="num">Items</th>
                  <th className="num">Amount</th>
                  <th>Status</th>
                  <th>Server</th>
                  <th className="num">Time</th>
                </tr>
              </thead>
              <tbody>
                {posOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="font-semibold text-brand-900">{order.id}</td>
                    <td className="text-ink-600">{order.outlet}</td>
                    <td>{order.table}</td>
                    <td className="num">{order.items}</td>
                    <td className="num">{money(order.amount)}</td>
                    <td><Pill tone={statusTone(order.status)}>{order.status}</Pill></td>
                    <td className="text-ink-600">{order.server}</td>
                    <td className="num text-ink-300">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3 text-[11px]">
            <span className="text-ink-300">Kitchen display connected · 2 stations · average ticket 11 min</span>
            <button type="button" className="font-semibold text-brand-600">Open kitchen display →</button>
          </div>
        </Card>

        <Card title="Table status" subtitle="Meridian Kitchen, dinner setup">
          <div className="grid grid-cols-3 gap-2 p-5">
            {Array.from({ length: 12 }, (_, index) => {
              const occupied = [1, 2, 4, 5, 7, 9, 11].includes(index);
              const reserved = [3, 8].includes(index);
              return (
                <div
                  key={index}
                  className={`rounded-lg border p-2.5 text-center ${
                    occupied
                      ? 'border-brand-600/20 bg-brand-600/5'
                      : reserved
                        ? 'border-amber-200 bg-amber-50'
                        : 'border-line bg-white'
                  }`}
                >
                  <p className="text-[11px] font-bold text-brand-900">T-{String(index + 1).padStart(2, '0')}</p>
                  <p className="mt-0.5 text-[9px] text-ink-300">{occupied ? 'Occupied' : reserved ? 'Reserved' : 'Free'}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-line px-5 py-3 text-[11px] text-ink-600">
            7 occupied · 2 reserved · 3 available
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Menu performance" subtitle="Best sellers today, with recipe margin">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Category</th>
                  <th className="num">Sold</th>
                  <th className="num">Price</th>
                  <th className="num">Margin</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((dish) => (
                  <tr key={dish.item}>
                    <td className="font-medium">{dish.item}</td>
                    <td className="text-ink-600">{dish.category}</td>
                    <td className="num">{dish.sold}</td>
                    <td className="num">{money(dish.price)}</td>
                    <td className="num">
                      <span className={dish.margin >= 65 ? 'font-semibold text-emerald-600' : 'text-ink-600'}>{dish.margin}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Outlet controls" subtitle="What the duty manager can action from here">
          <div className="grid gap-3 p-5 sm:grid-cols-2">
            {[
              { title: 'Happy hour', body: 'Lobby Bar, 17:00–19:00. 20% on draught beer.', status: 'Running' },
              { title: 'Sunday brunch', body: 'Meridian Kitchen. 142 of 180 covers sold.', status: 'Open' },
              { title: 'Menu 86 list', body: '2 items out: sea bass, burrata.', status: '2 items' },
              { title: 'Discount approvals', body: '1 request over 15% waiting for duty manager.', status: '1 pending' },
            ].map((control) => (
              <div key={control.title} className="rounded-lg border border-line p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-brand-900">{control.title}</p>
                  <Pill tone={control.status === '1 pending' ? 'warning' : 'success'}>{control.status}</Pill>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-ink-600">{control.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
