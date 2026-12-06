import type { Metadata } from 'next';
import { CtaBand, PageHero, Section, SectionHeading } from '@/components/site-page';
import { stats, testimonials } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Customer stories',
  description:
    'How hotels, resorts, restaurants and banquet teams run on the platform, in their own words.',
};

const stories = [
  ...testimonials,
  {
    quote:
      'Night audit used to be a two-person argument about which system was right. Now it is one button and a trial balance that ties out.',
    name: 'Financial controller',
    property: 'Business hotel, Hyderabad',
  },
  {
    quote:
      'The spa and the front desk finally agree on what a guest has paid for. Package redemption stopped being a phone call.',
    name: 'Spa director',
    property: 'Wellness resort, Goa',
  },
  {
    quote:
      'We opened a second property on the same chart of accounts. The owner pack arrived on day one instead of after a month of spreadsheet work.',
    name: 'Cluster general manager',
    property: 'Two-property group, Sri Lanka',
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Customer stories"
        title="The migration is the story. The reporting is the proof."
        description="Teams move for different reasons: a desk that cannot keep up, a group that cannot consolidate, a close that runs into the next month. These are the outcomes they describe afterwards."
        actions={
          <>
            <a href="#stories" className="btn btn-primary">
              Read the stories
            </a>
            <a href="/contact" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Talk to a reference customer
            </a>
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

      <Section id="stories">
        <SectionHeading eyebrow="In their words" title="Six properties, six different reasons to switch." />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <figure key={story.quote} className="card flex h-full flex-col p-6">
              <blockquote className="flex-1 text-[14px] leading-relaxed text-ink-900">“{story.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 text-xs">
                <span className="block font-semibold text-brand-900">{story.name}</span>
                <span className="text-ink-600">{story.property}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Implementation</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900">
                What a rollout actually looks like.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                The timeline below is typical for a single full-service property. Groups phase it property by property, with a
                parallel run before the old system is switched off.
              </p>
            </div>
            <ol className="space-y-5">
              {[
                { week: 'Week 1', title: 'Discovery and mapping', body: 'Room types, rate plans, outlets, taxes, chart of accounts and the reports the team relies on.' },
                { week: 'Week 2', title: 'Configuration and migration', body: 'Property setup, profile and company migration, rate loading, channel and payment certification.' },
                { week: 'Week 3', title: 'Training and parallel run', body: 'Role-based training, a shadow weekend on live arrivals, and fixes before the switch.' },
                { week: 'Week 4', title: 'Go-live and stabilise', body: 'Old system read-only, first night audit supervised, daily check-ins for two weeks.' },
              ].map((step) => (
                <li key={step.week} className="flex gap-4">
                  <span className="w-16 shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] text-accent-500">{step.week}</span>
                  <div>
                    <h3 className="text-sm font-bold text-brand-900">{step.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ask for a reference in your segment."
        body="We will connect you with a property of a similar size and operating model, not a logo wall."
      />
    </>
  );
}
