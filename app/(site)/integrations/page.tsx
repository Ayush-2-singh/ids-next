import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero, Section, SectionHeading } from '@/components/site-page';
import { integrationGroups } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Integrations',
  description:
    'Channel managers, payments, accounting, guest messaging, door locks and revenue tools connected to the hotel platform.',
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title="350+ connections, one operating record."
        description="Distribution, payments, accounting, locks and guest tools connect through documented interfaces rather than one-off scripts. Rates, bookings and folios stay in sync."
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Talk to an integration engineer
            </Link>
            <Link href="/partners" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Become a partner
            </Link>
          </>
        }
        aside={
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-white p-6">
            {[
              { value: '350+', label: 'certified partners' },
              { value: '60 sec', label: 'rate push latency' },
              { value: '2-way', label: 'rate and inventory' },
              { value: 'REST', label: 'documented API' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xl font-extrabold tracking-tight text-brand-900">{item.value}</p>
                <p className="mt-1 text-[11px] text-ink-600">{item.label}</p>
              </div>
            ))}
          </div>
        }
      />

      <Section>
        <SectionHeading
          eyebrow="Where they plug in"
          title="The connections that decide whether a property runs cleanly."
          body="A missing mapping or a lagging sync turns into an overbooking or a rate-parity call. The platform surfaces both before they cost money."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {integrationGroups.map((group) => (
            <div key={group.name} className="card p-6">
              <h3 className="text-sm font-bold text-brand-900">{group.name}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{group.body}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.names.map((name) => (
                  <span key={name} className="rounded-full border border-line bg-surface-50 px-2.5 py-1 text-[10px] font-medium text-ink-600">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-ink-300">
          Names are shown to illustrate the categories of partner a property typically connects. Certification and commercial
          terms are confirmed per integration during implementation.
        </p>
      </Section>

      <section className="border-y border-line bg-brand-900 text-white">
        <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <p className="eyebrow eyebrow-accent">For developers</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">An API, not a back door.</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">
              Authenticated REST endpoints, signed webhooks, idempotent writes and sandbox properties. Partner apps are
              reviewed against the same scope and audit rules as our own modules.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Request API access
              </Link>
              <Link href="/security" className="btn btn-secondary">
                Security model
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 font-mono text-[11px] leading-relaxed text-white/65">
            <p className="text-accent-500">POST /v1/properties/blr-01/rates</p>
            <p className="mt-3">{'{'}</p>
            <p className="pl-4">&quot;room_type&quot;: &quot;DLX-K&quot;,</p>
            <p className="pl-4">&quot;date_from&quot;: &quot;2026-12-07&quot;,</p>
            <p className="pl-4">&quot;date_to&quot;: &quot;2026-12-13&quot;,</p>
            <p className="pl-4">&quot;amount&quot;: 7800,</p>
            <p className="pl-4">&quot;currency&quot;: &quot;INR&quot;</p>
            <p>{'}'}</p>
            <p className="mt-3 text-emerald-400">202 accepted · push queued to 6 channels</p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring the stack you already have."
        body="Most properties keep their payment gateway, locks and accounting software. We certify the connection and document the mapping before go-live."
        primary={{ href: '/contact', label: 'Book a technical call' }}
      />
    </>
  );
}
