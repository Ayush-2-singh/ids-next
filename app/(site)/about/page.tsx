import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, FeatureGrid, PageHero, Section, SectionHeading } from '@/components/site-page';
import { stats } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'A hospitality software team building front office, outlets, finance and owner reporting on one operating record.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Hospitality software built by people who have closed a night audit."
        description="The product exists because the alternative is a desk running one system, the kitchen running another and finance rebuilding both in a spreadsheet. We build the single record instead."
        actions={
          <>
            <Link href="/careers" className="btn btn-primary">
              See open roles
            </Link>
            <Link href="/contact" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Talk to us
            </Link>
          </>
        }
      />

      <section className="border-b border-line bg-brand-900 py-12 text-white">
        <div className="container-page grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-extrabold tracking-tight text-accent-500">{stat.value}</p>
              <p className="mt-1 text-[11px] text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">Why we build this</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900 md:text-4xl">
              The property is the source of truth. Everything else should follow it.
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink-600">
              <p>
                A hotel already produces the data it needs: every arrival, cover, treatment, purchase order and payment is
                recorded somewhere. The failure is that those records live in systems that do not agree, so managers spend the
                shift reconciling instead of running the property.
              </p>
              <p>
                We build the operating core first, then the modules around it. The front desk, the kitchen, the spa, the store
                and the owner pack read the same guest, the same folio and the same business date. When they disagree, it is a
                bug, not a normal Tuesday.
              </p>
              <p>
                The product is opinionated about the unglamorous parts: night audit, shift handover, rate parity, tax mapping
                and the month-end close. Those are where a property actually loses money.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Built for the shift', body: 'Every screen answers a question a person asks during a shift, not a question a brochure asks.' },
              { title: 'One record, no re-keying', body: 'Modules share the guest, folio and ledger. Integration is the default, not an add-on.' },
              { title: 'Implementation is product work', body: 'Migration, training and go-live are designed, measured and repeatable.' },
            ].map((item) => (
              <div key={item.title} className="card p-5">
                <h3 className="text-sm font-bold text-brand-900">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-20">
          <SectionHeading eyebrow="How we work" title="Principles that survive a busy Saturday." />
          <FeatureGrid
            columns={3}
            items={[
              { title: 'Measure the operation', body: 'Time to check in, rooms cleaned per shift, covers per labour hour, days to close. If it cannot be measured, it is not done.' },
              { title: 'Design for the handover', body: 'The next shift is the real user. Notes, exceptions and unfinished work have to survive the change of guard.' },
              { title: 'Make the audit boring', body: 'A night audit should be a controlled, repeatable run with a trial balance that ties, not an investigation.' },
              { title: 'Ship the migration path', body: 'A new system is judged on the data it brings across and the reports it replaces, not the demo.' },
              { title: 'Support the person, not the ticket', body: 'Support agents can see the screen the user is on, with permission, and resolve in context.' },
              { title: 'Keep the exit open', body: 'Data export, documented APIs and no contract clause that holds a property’s own records hostage.' },
            ]}
          />
        </div>
      </section>

      <Section>
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="eyebrow">Where we work</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-900">Close to the properties.</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Product and engineering in Bengaluru, with implementation and support teams across the regions we serve.
            </p>
          </div>
          <div className="md:col-span-2 grid gap-3 sm:grid-cols-2">
            {['Bengaluru · product and engineering', 'Dubai · Middle East implementation', 'Singapore · APAC support', 'Remote · revenue and success'].map((office) => (
              <div key={office} className="rounded-lg border border-line px-4 py-3 text-[12px] text-ink-600">
                {office}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        title="See what the team built."
        body="The demo is the product, not a marketing mockup. Open it and judge the workflow."
        primary={{ href: '/careers', label: 'Join the team' }}
      />
    </>
  );
}
