import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, FeatureGrid, PageHero, Section, SectionHeading } from '@/components/site-page';
import { careers } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Open roles in hospitality product engineering, implementation, support and revenue management.',
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build software for the shift that never stops."
        description="Hotels run at 3 a.m. The product has to work then too. We hire people who care about the handover, the exception and the person at the desk at the end of a double shift."
        actions={
          <>
            <a href="#roles" className="btn btn-primary">
              See open roles
            </a>
            <Link href="/about" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              How we work
            </Link>
          </>
        }
      />

      <Section id="roles">
        <SectionHeading eyebrow="Open roles" title="Five roles, across product, delivery and revenue." />
        <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Team</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {careers.map((role) => (
                  <tr key={role.role}>
                    <td className="font-semibold text-brand-900">{role.role}</td>
                    <td className="text-ink-600">{role.team}</td>
                    <td className="text-ink-600">{role.location}</td>
                    <td><span className="rounded-full bg-surface-50 px-2.5 py-1 text-[10px] font-medium text-ink-600">Full time</span></td>
                    <td>
                      <a href="mailto:careers@example.com" className="text-[11px] font-semibold text-brand-600">
                        Apply →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-20">
          <SectionHeading eyebrow="Why here" title="What the work gives you." />
          <FeatureGrid
            items={[
              { title: 'Real operational problems', body: 'Night audit, rate parity, shift handover and month-end close. The problems are concrete and the feedback is immediate.' },
              { title: 'Ownership of a surface', body: 'Small teams own a module end to end: schema, screen, support and the metrics that say it works.' },
              { title: 'Properties as a classroom', body: 'Spend time on property with the people who use the product, including a night shift.' },
              { title: 'Remote-friendly, timezone-honest', body: 'Core hours overlap with the region you support. On-call is compensated and rotated.' },
              { title: 'Learning budget', body: 'Courses, certifications and conference travel for the work you actually do.' },
              { title: 'Health and family cover', body: 'Medical cover for you and dependants, plus paid leave that people are expected to take.' },
            ]}
          />
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Hiring process</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900">Four conversations, no puzzle rounds.</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-600">
              We ask about work you have actually done. If the role is technical, there is a practical exercise based on a real
              product problem, done in your own time and paid for.
            </p>
          </div>
          <ol className="space-y-4">
            {[
              { step: '01', title: 'Intro call', body: 'Thirty minutes on your experience and what you want next.' },
              { step: '02', title: 'Craft interview', body: 'A deep conversation about a system or a rollout you owned.' },
              { step: '03', title: 'Practical exercise', body: 'A scoped problem, reviewed together. Paid for senior technical roles.' },
              { step: '04', title: 'Team and values', body: 'Meet the people you would work with and ask the awkward questions.' },
            ].map((item) => (
              <li key={item.step} className="flex gap-4 rounded-xl border border-line p-4">
                <span className="text-[11px] font-bold text-accent-500">{item.step}</span>
                <div>
                  <h3 className="text-sm font-bold text-brand-900">{item.title}</h3>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-ink-600">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand
        title="No role that fits? Send the work anyway."
        body="Tell us what you have built and the part of hotel operations you want to fix. We read every note."
        primary={{ href: '/contact', label: 'Introduce yourself' }}
        secondary={{ href: '/about', label: 'About the team' }}
      />
    </>
  );
}
