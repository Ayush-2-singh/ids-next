import { Card, Kpi, PageHeader, Pill, Progress, money, statusTone } from '@/components/app-ui';
import { spaAppointments, therapists } from '@/lib/demo';

const packages = [
  { name: 'Signature ritual · 90 min', sold: 14, revenue: 95200, remaining: '6 sessions outstanding' },
  { name: 'Couples escape · 120 min', sold: 8, revenue: 78400, remaining: '2 vouchers open' },
  { name: 'Monthly spa membership', sold: 42, revenue: 126000, remaining: '₹ 42,000 recurring' },
];

export default function SpaPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Spa and wellness"
        description="Therapist and room scheduling, treatments, packages and retail, billed to the guest folio or paid at the desk."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Therapist rosters
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              New appointment
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Appointments" value="24" delta="6 remaining" note="today" accent="neutral" />
        <Kpi label="Utilisation" value="72%" delta="+6 pts" note="therapist hours" />
        <Kpi label="Treatment revenue" value="₹ 86,400" delta="+11%" note="today" />
        <Kpi label="Retail" value="₹ 18,200" delta="21% of sales" note="today" />
        <Kpi label="Rebooking rate" value="58%" delta="+4 pts" note="last 30 days" />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Today’s schedule"
          subtitle="Sunday, 6 December · 6 of 24 appointments shown"
          action={<Pill tone="info">Rooms S-1 to S-5</Pill>}
        >
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Guest</th>
                  <th>Treatment</th>
                  <th>Therapist</th>
                  <th>Room</th>
                  <th>Status</th>
                  <th className="num">Price</th>
                </tr>
              </thead>
              <tbody>
                {spaAppointments.map((appointment) => (
                  <tr key={`${appointment.time}-${appointment.guest}`}>
                    <td className="font-semibold">{appointment.time}</td>
                    <td>{appointment.guest}</td>
                    <td className="text-ink-600">{appointment.treatment}</td>
                    <td className="text-ink-600">{appointment.therapist}</td>
                    <td>{appointment.room}</td>
                    <td>
                      <Pill tone={statusTone(appointment.status)}>{appointment.status}</Pill>
                    </td>
                    <td className="num">{money(appointment.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-5">
          <Card title="Therapists" subtitle="Utilisation this shift">
            <ul className="divide-y divide-line">
              {therapists.map((therapist) => (
                <li key={therapist.name} className="px-5 py-3.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-brand-900">{therapist.name}</span>
                    <span className="text-ink-300">{therapist.treatments} treatments · ★ {therapist.rating}</span>
                  </div>
                  <div className="mt-2"><Progress value={therapist.utilisation} /></div>
                  <p className="mt-1.5 text-[10px] text-ink-300">{therapist.utilisation}% booked · 2 slots open</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Rooms and resources" subtitle="Availability now">
            <div className="grid grid-cols-2 gap-2 p-4">
              {['S-1', 'S-2', 'S-3', 'S-4', 'S-5', 'Steam'].map((room, index) => (
                <div key={room} className={`rounded-lg border p-2.5 text-center ${index === 1 || index === 4 ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50'}`}>
                  <p className="text-[11px] font-bold text-brand-900">{room}</p>
                  <p className="mt-0.5 text-[9px] text-ink-600">{index === 1 || index === 4 ? 'In use' : 'Available'}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Packages and memberships" subtitle="Prepaid sessions and recurring plans">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Package</th>
                  <th className="num">Sold</th>
                  <th className="num">Revenue</th>
                  <th>Outstanding</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((item) => (
                  <tr key={item.name}>
                    <td className="font-medium">{item.name}</td>
                    <td className="num">{item.sold}</td>
                    <td className="num">{money(item.revenue)}</td>
                    <td className="text-[11px] text-ink-600">{item.remaining}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Retail and stock" subtitle="Low stock needs a purchase request">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th className="num">On hand</th>
                  <th className="num">Par</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Signature massage oil 200 ml', onHand: 6, par: 24 },
                  { name: 'Himalayan bath salts', onHand: 18, par: 30 },
                  { name: 'Spa robe, unisex', onHand: 22, par: 20 },
                  { name: 'Aromatherapy candle', onHand: 4, par: 16 },
                ].map((product) => (
                  <tr key={product.name}>
                    <td className="font-medium">{product.name}</td>
                    <td className="num">{product.onHand}</td>
                    <td className="num text-ink-600">{product.par}</td>
                    <td>
                      <Pill tone={product.onHand < product.par ? 'warning' : 'success'}>
                        {product.onHand < product.par ? 'Reorder' : 'In stock'}
                      </Pill>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
