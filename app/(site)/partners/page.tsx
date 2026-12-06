import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, FeatureGrid, PageHero, Section, SectionHeading } from '@/components/site-page';

export const metadata: Metadata = {
  title: 'Partners',
  description:
    'Technology, implementation and referral partnerships for the hotel operating platform.',
};

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Build, implement or refer. The property still gets one record."
        description="We work with technology vendors, implementation consultancies and regional advisors. Every partner is held to the same data, security and support standards as our own team."
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Apply to partner
            </Link>
            <Link href="/integrations" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Integration catalogue
            </Link>
          </>
        }
      />

      <Section>
        <SectionHeading eyebrow="Partner types" title="Three ways to work with us." />
        <FeatureGrid
          items={[
            {
              title: 'Technology partners',
              body: 'Channel managers, payment providers, locks, revenue tools and accounting software. Certified API access, sandbox property and a joint go-to-market path.',
            },
            {
              title: 'Implementation partners',
              body: 'Regional consultancies that configure, migrate and train. Certification covers the PMS core, outlets and finance, with leads routed by region.',
            },
            {
              title: 'Advisors and referrers',
              body: 'Hospitality consultants and management companies that recommend the platform. Transparent referral terms and no pressure to resell.',
            },
          ]}
        />
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Certification</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900">Four steps to certified.</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                Certification is technical, not commercial. A partner is listed only after the integration or delivery team
                has passed the same checks we run internally.
              </p>
            </div>
            <ol className="space-y-4">
              {[
                { title: 'Apply and scope', body: 'Tell us the product, the market and the properties you already serve.' },
                { title: 'Sandbox build', body: 'A dedicated sandbox property, API credentials and a named engineering contact.' },
                { title: 'Certification', body: 'Functional tests, error handling, security review and a support escalation path.' },
                { title: 'Launch', body: 'Directory listing, joint onboarding and a quarterly review of live accounts.' },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-xl border border-line bg-white p-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-900 text-[11px] font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-brand-900">{step.title}</h3>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-ink-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="text-sm font-bold text-brand-900">What partners get</h2>
            <ul className="mt-3 space-y-2 text-[13px] text-ink-600">
              <li>· A named partner manager and technical contact</li>
              <li>· Sandbox properties and test payment credentials</li>
              <li>· Co-marketing and joint customer stories</li>
              <li>· Referral or reseller terms, in writing</li>
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="text-sm font-bold text-brand-900">What we ask</h2>
            <ul className="mt-3 space-y-2 text-[13px] text-ink-600">
              <li>· Named support escalation and response times</li>
              <li>· Security review before production access</li>
              <li>· No silent data access outside the agreed scope</li>
              <li>· Honest representation of certified capability</li>
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Start with the technical fit."
        body="Send the integration or delivery model you have in mind. We will tell you within a week whether there is a real fit."
        primary={{ href: '/contact', label: 'Apply to partner' }}
        secondary={{ href: '/integrations', label: 'See integrations' }}
      />
    </>
  );
}
