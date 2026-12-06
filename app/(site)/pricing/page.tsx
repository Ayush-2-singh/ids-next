import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero, Section, SectionHeading } from '@/components/site-page';
import { faqs, pricingPlans } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent hotel software pricing by room count, with front desk, housekeeping, POS, finance and owner reporting included.',
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Priced by rooms, not by the person at the desk."
        description="Every plan includes unlimited front desk and housekeeping users. Pick the modules the property needs; add outlets and back office as you grow."
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Get a written quote
            </Link>
            <Link href="/app" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Try the demo first
            </Link>
          </>
        }
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-6 ${
                plan.highlight ? 'border-brand-900 bg-brand-900 text-white shadow-2xl' : 'border-line bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className={`text-lg font-bold ${plan.highlight ? 'text-white' : 'text-brand-900'}`}>{plan.name}</h2>
                {plan.highlight && (
                  <span className="rounded-full bg-accent-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#04211f]">
                    Most chosen
                  </span>
                )}
              </div>
              <p className={`mt-2 text-[13px] leading-relaxed ${plan.highlight ? 'text-white/60' : 'text-ink-600'}`}>{plan.summary}</p>
              <div className="mt-6">
                <p className={`text-3xl font-extrabold tracking-tight ${plan.highlight ? 'text-white' : 'text-brand-900'}`}>{plan.price}</p>
                <p className={`mt-1 text-[11px] ${plan.highlight ? 'text-white/50' : 'text-ink-300'}`}>{plan.unit}</p>
              </div>
              <ul className="mt-6 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className={`flex items-start gap-2 text-[13px] ${plan.highlight ? 'text-white/75' : 'text-ink-600'}`}>
                    <span className={`mt-0.5 text-[11px] ${plan.highlight ? 'text-accent-500' : 'text-accent-500'}`}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-7 flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${
                  plan.highlight ? 'bg-accent-500 text-[#04211f] hover:bg-[#00918f]' : 'bg-brand-900 text-white hover:bg-brand-700'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 rounded-2xl border border-line bg-surface-50 p-6 md:grid-cols-3">
          <div>
            <p className="text-[12px] font-bold text-brand-900">No per-user licence</p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-600">Front desk, housekeeping and duty managers are unlimited on every plan.</p>
          </div>
          <div>
            <p className="text-[12px] font-bold text-brand-900">Migration included</p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-600">Profiles, companies, rate plans and open balances are migrated on Professional and above.</p>
          </div>
          <div>
            <p className="text-[12px] font-bold text-brand-900">Annual option</p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-600">Pay annually and get two months free, with a fixed price for 24 months.</p>
          </div>
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-20">
          <SectionHeading eyebrow="Questions" title="The details buyers ask before signing." />
          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
            {faqs.map((faq) => (
              <div key={faq.q} className="px-5 py-4">
                <dt className="text-sm font-semibold text-brand-900">{faq.q}</dt>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-ink-600">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="Need a number for a specific property?"
        body="Send the room count, outlets and the modules you need. We will return a written quote with implementation dates."
        primary={{ href: '/contact', label: 'Request a quote' }}
      />
    </>
  );
}
