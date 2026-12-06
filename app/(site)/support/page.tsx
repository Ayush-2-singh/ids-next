import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero, Section, SectionHeading } from '@/components/site-page';
import { faqs, supportPoints } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Support',
  description:
    '24×7 hotel software support with in-app cases, SLA-backed response and disaster recovery.',
};

const channels = [
  { name: 'In-app case', detail: 'Raise from any screen with property context attached.', sla: 'First response 15 min' },
  { name: 'Live chat', detail: 'Weekday coverage across IST, GST and SGT.', sla: 'Under 2 min queue' },
  { name: 'Phone and SOS', detail: 'For anything stopping check-in or service.', sla: '15 min callback' },
  { name: 'Email', detail: 'Non-urgent requests and documentation.', sla: 'Within 4 hours' },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Support that runs on the same clock as the front desk."
        description="A property does not stop at 18:00. Cases are triaged across time zones, with in-app escalation for anything that stops a check-in, a payment or a service."
        actions={
          <>
            <a href="#contact" className="btn btn-primary">
              Contact support
            </a>
            <Link href="/app/settings" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Check system settings
            </Link>
          </>
        }
        aside={
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-white p-6">
            {[
              { value: '24×7', label: 'coverage' },
              { value: '89%', label: 'closed within SLA' },
              { value: '15 min', label: 'SOS callback' },
              { value: '30', label: 'languages' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xl font-extrabold tracking-tight text-brand-900">{item.value}</p>
                <p className="mt-1 text-[11px] text-ink-600">{item.label}</p>
              </div>
            ))}
          </div>
        }
      />

      <section className="border-b border-line bg-emerald-50/60">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3 text-[12px]">
          <span className="flex items-center gap-2 font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            All systems operational
          </span>
          <span className="text-emerald-800/70">Last checked 14:02 IST · APIs, POS and channel sync healthy</span>
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="Channels" title="Pick the channel that fits the urgency." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => (
            <div key={channel.name} className="card p-5">
              <h3 className="text-sm font-bold text-brand-900">{channel.name}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-ink-600">{channel.detail}</p>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-500">{channel.sla}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:py-20" id="contact">
          <div>
            <p className="eyebrow">What you can expect</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900">The same support model for every plan.</h2>
            <ul className="mt-6 space-y-3">
              {supportPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-ink-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-[11px] font-bold text-brand-900">
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="text-sm font-bold text-brand-900">Open a support case</h2>
            <p className="mt-1 text-[12px] text-ink-600">This demo form is illustrative. Live customers raise cases inside the product.</p>
            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Property</span>
                <input className="app-input" placeholder="The Grand Meridian" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">What is affected?</span>
                <select className="app-input" defaultValue="front-desk">
                  <option value="front-desk">Front desk or check-in</option>
                  <option value="payments">Payments or billing</option>
                  <option value="pos">POS or kitchen</option>
                  <option value="channels">Channels or rates</option>
                  <option value="access">User access</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Describe the issue</span>
                <textarea className="app-input min-h-24" placeholder="What were you doing, what happened, and how urgent is it?" />
              </label>
            </div>
            <button type="button" className="btn btn-primary mt-4 w-full">
              Raise case
            </button>
            <p className="mt-3 text-center text-[10px] text-ink-300">For a live outage, use the SOS number in the app.</p>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="FAQ" title="Answers before the call." />
        <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
          {faqs.map((faq) => (
            <details key={faq.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-brand-900 [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span className="text-ink-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-ink-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Need a human now?"
        body="Sales cannot see your property. Support can. Use the in-app case or the SOS line for anything blocking service."
        primary={{ href: '/contact', label: 'Contact the team' }}
        secondary={{ href: '/app', label: 'Open the demo' }}
      />
    </>
  );
}
