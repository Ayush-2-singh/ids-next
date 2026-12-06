import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, CheckList, PageHero, Section, SectionHeading } from '@/components/site-page';
import { securityPoints } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Security and compliance',
  description:
    'Role-based access, audit trails, encryption, data residency and tested recovery for hotel operations data.',
};

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security and trust"
        title="Guest data, money movement and audit trails handled like operations data."
        description="A hotel system holds identity documents, payment tokens, rate strategy and staff records. Access, audit and recovery are part of the product, not a policy PDF."
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Request the security pack
            </Link>
            <Link href="/app/settings" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              See roles in the demo
            </Link>
          </>
        }
      />

      <Section>
        <SectionHeading eyebrow="Controls" title="What is enforced in the product." />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {securityPoints.map((point) => (
            <div key={point.title} className="card p-6">
              <h3 className="text-sm font-bold text-brand-900">{point.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{point.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="eyebrow">Access model</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900">Least privilege, by property and by shift.</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              Roles are templates, not fixed boxes. A group can give a cluster GM read access to three properties and write
              access to one, while a night auditor sees the desk and the audit but not rate strategy.
            </p>
            <div className="mt-6">
              <CheckList
                items={[
                  'Property and department scoping on every permission',
                  'Maker-checker on refunds, voids, rate overrides and purchase orders',
                  'Session policy with idle timeout and optional SSO',
                  'Immutable audit records with export for external auditors',
                ]}
              />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-300">Compliance posture</p>
            <ul className="mt-4 divide-y divide-line">
              {[
                { label: 'ISO 27001 aligned controls', value: 'Annual internal audit' },
                { label: 'SOC 2 alignment', value: 'Evidence pack available' },
                { label: 'PCI-DSS', value: 'Card data tokenised at provider' },
                { label: 'India DPDP', value: 'Consent, retention and erasure flows' },
                { label: 'GDPR', value: 'DPA and sub-processor list' },
                { label: 'Recovery objective', value: 'RTO 4 hours · RPO 15 minutes' },
              ].map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3 py-3 text-[12px]">
                  <span className="text-ink-600">{item.label}</span>
                  <span className="text-right font-medium text-brand-900">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Send the security questionnaire before the demo."
        body="We will return the architecture note, data-flow diagram, sub-processor list and the latest penetration-test summary under NDA."
        primary={{ href: '/contact', label: 'Request security pack' }}
        secondary={{ href: '/support', label: 'Talk to support' }}
      />
    </>
  );
}
