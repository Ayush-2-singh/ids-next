import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section } from '@/components/site-page';

export const metadata: Metadata = {
  title: 'Contact and demo',
  description:
    'Request a demo, a written quote, migration help or support for a live property.',
};

const offices = [
  { city: 'Bengaluru', role: 'Head office and product', lines: ['12 Residency Road', 'Bengaluru 560025, India'] },
  { city: 'Dubai', role: 'Middle East sales and delivery', lines: ['Business Bay', 'Dubai, UAE'] },
  { city: 'Singapore', role: 'APAC support', lines: ['Anson Road', 'Singapore 079911'] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about the property, not the brochure."
        description="A demo is most useful when it uses your room count, outlets and the reports you actually rely on. Share a few details and we will shape the walkthrough around them."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
              <h2 className="text-lg font-bold text-brand-900">Request a demo or quote</h2>
              <p className="mt-1.5 text-[13px] text-ink-600">This demo form is illustrative and does not submit anywhere.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">First name</span>
                  <input className="app-input" placeholder="Ananya" autoComplete="given-name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Last name</span>
                  <input className="app-input" placeholder="Sharma" autoComplete="family-name" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Work email</span>
                  <input className="app-input" type="email" placeholder="you@property.com" autoComplete="email" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Phone</span>
                  <input className="app-input" type="tel" placeholder="+91" autoComplete="tel" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Property or company</span>
                  <input className="app-input" placeholder="The Grand Meridian" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Property type</span>
                  <select className="app-input" defaultValue="hotel">
                    <option value="hotel">Hotel</option>
                    <option value="resort">Resort</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="spa">Spa or club</option>
                    <option value="banquet">Banquet or convention</option>
                    <option value="group">Multi-property group</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Rooms</span>
                  <select className="app-input" defaultValue="20-60">
                    <option value="under-20">Under 20</option>
                    <option value="20-60">20–60</option>
                    <option value="60-150">60–150</option>
                    <option value="150+">150+</option>
                    <option value="group">Multiple properties</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">What do you want to fix first?</span>
                  <textarea
                    className="app-input min-h-28"
                    placeholder="Front desk speed, channel parity, housekeeping visibility, month-end close…"
                  />
                </label>
                <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-ink-600 sm:col-span-2">
                  <input type="checkbox" className="mt-0.5" />
                  I agree to be contacted about this request. See the{' '}
                  <Link href="/privacy" className="font-semibold text-brand-600">privacy notice</Link>.
                </label>
              </div>

              <button type="button" className="btn btn-primary mt-6 w-full sm:w-auto">
                Send request
              </button>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-brand-900 p-6 text-white">
              <p className="eyebrow eyebrow-accent">Already live?</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight">Use support, not sales.</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-white/60">
                Support has property context, an SLA and escalation. Sales cannot see your tickets.
              </p>
              <Link href="/support" className="btn btn-primary mt-4 w-full">
                Open support
              </Link>
            </div>

            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-sm font-bold text-brand-900">Sales</h2>
              <ul className="mt-3 space-y-2 text-[13px] text-ink-600">
                <li><a href="mailto:sales@example.com" className="font-medium text-brand-600">sales@example.com</a></li>
                <li><a href="tel:+919916134605">+91 9916 134 605</a></li>
                <li className="text-[11px] text-ink-300">Monday to Saturday, 09:00–19:00 IST</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-sm font-bold text-brand-900">Offices</h2>
              <ul className="mt-3 space-y-4">
                {offices.map((office) => (
                  <li key={office.city}>
                    <p className="text-[12px] font-semibold text-brand-900">{office.city}</p>
                    <p className="text-[10px] uppercase tracking-wide text-ink-300">{office.role}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink-600">
                      {office.lines.map((line) => <span key={line} className="block">{line}</span>)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface-50 p-6 text-[12px] leading-relaxed text-ink-600">
              Prefer to look first?{' '}
              <Link href="/app" className="font-semibold text-brand-600">Open the operating demo</Link> and walk the
              screens before a call.
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
