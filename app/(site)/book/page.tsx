import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, SectionHeading } from '@/components/site-page';

export const metadata: Metadata = {
  title: 'Book a room',
  description:
    'Book direct with the best available rate, flexible cancellation and no booking fee. Sample booking engine for the demo property.',
};

const rooms = [
  {
    name: 'Deluxe Queen',
    price: 5900,
    size: '28 sq m',
    features: ['Queen bed', 'City view', 'Breakfast for one', 'Free cancellation until 24h'],
  },
  {
    name: 'Deluxe King',
    price: 7800,
    size: '32 sq m',
    features: ['King bed', 'High floor on request', 'Breakfast for two', 'Free cancellation until 24h'],
  },
  {
    name: 'Premier Twin',
    price: 6400,
    size: '30 sq m',
    features: ['Two twin beds', 'Work desk', 'Breakfast for two', 'Lounge access'],
  },
  {
    name: 'Club Suite',
    price: 11400,
    size: '52 sq m',
    features: ['Separate living room', 'Club lounge access', 'Airport transfer', 'Late check-out'],
  },
];

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Direct booking"
        title="The same rooms, without the commission."
        description="This is the direct booking engine that writes straight into the property management system. Rates, availability and policies come from the same record the front desk uses."
        aside={
          <div className="rounded-2xl border border-line bg-white p-5 shadow-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-300">Check availability</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-ink-600">Check-in</span>
                <input type="date" defaultValue="2026-12-07" className="app-input" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-ink-600">Check-out</span>
                <input type="date" defaultValue="2026-12-10" className="app-input" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-ink-600">Guests</span>
                <select className="app-input" defaultValue="2">
                  <option value="1">1 adult</option>
                  <option value="2">2 adults</option>
                  <option value="3">2 adults, 1 child</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold text-ink-600">Rooms</span>
                <select className="app-input" defaultValue="1">
                  <option value="1">1 room</option>
                  <option value="2">2 rooms</option>
                  <option value="3">3 rooms</option>
                </select>
              </label>
            </div>
            <button type="button" className="btn btn-primary mt-4 w-full">
              Check availability
            </button>
            <p className="mt-3 text-center text-[10px] leading-relaxed text-ink-300">
              Sample engine. No card is collected and no reservation is created.
            </p>
          </div>
        }
      />

      <Section>
        <SectionHeading eyebrow="Rooms" title="Choose the room, see the rate." body="Rates below are per night, excluding taxes, for 7–10 December 2026." />
        <div className="mt-10 space-y-4">
          {rooms.map((room) => (
            <div key={room.name} className="card grid gap-5 p-5 md:grid-cols-[1.2fr_1fr_auto] md:items-center md:p-6">
              <div>
                <h3 className="text-lg font-bold text-brand-900">{room.name}</h3>
                <p className="mt-1 text-[11px] text-ink-300">{room.size} · breakfast included · sample inventory</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {room.features.map((feature) => (
                    <span key={feature} className="rounded-full bg-surface-50 px-2.5 py-1 text-[10px] text-ink-600">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-[11px] text-ink-600">
                <p>2 rooms left at this rate</p>
                <p className="mt-1">Free cancellation until 24 hours before arrival</p>
                <p className="mt-1">Pay at the property or prepay and save 8%</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-ink-300">per night from</p>
                <p className="text-xl font-extrabold text-brand-900">₹ {room.price.toLocaleString('en-IN')}</p>
                <button type="button" className="btn btn-primary mt-2 w-full md:w-auto">
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-20">
          <SectionHeading eyebrow="Why book direct" title="Three reasons the rate is better here." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { title: 'No booking fee', body: 'The price you see is the price the hotel receives. Nothing is added at checkout.' },
              { title: 'The property owns the booking', body: 'Your reservation lands in the PMS immediately, with the preference notes the desk can see.' },
              { title: 'Direct changes and upgrades', body: 'Modify dates, add a transfer or ask for an upgrade without going through an intermediary.' },
            ].map((item) => (
              <div key={item.title} className="card p-5">
                <h3 className="text-sm font-bold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-brand-900">Policies</h2>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-600">
              <li>Check-in from 14:00, check-out by 12:00. Early check-in subject to availability.</li>
              <li>Free cancellation until 24 hours before arrival on flexible rates. Advance-purchase rates are non-refundable.</li>
              <li>Children under 6 stay free with existing bedding. Extra bed chargeable at ₹ 1,200 per night.</li>
              <li>Taxes are applied at checkout according to the applicable GST slab.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold text-brand-900">Need help with a booking?</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-600">
              Call the property directly or open the support page. For group and banquet enquiries, use the sales form.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Contact the property
              </Link>
              <Link href="/app/reservations" className="btn border border-line bg-white text-brand-900">
                See how it lands in the PMS
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
