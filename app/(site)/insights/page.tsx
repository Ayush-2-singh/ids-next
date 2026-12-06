import type { Metadata } from 'next';
import { CtaBand, PageHero, Section } from '@/components/site-page';
import { insights } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Notes on hotel operations, revenue, housekeeping productivity, procurement and the technology behind them.',
};

const topics = ['Front office', 'Revenue management', 'Housekeeping', 'F&B costing', 'Procurement', 'Owner reporting', 'Guest experience', 'Security'];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Operating notes, not thought leadership."
        description="Short, specific writing about the things that break in a hotel and what to instrument first. Written for the people who run the shift."
        actions={
          <a href="#latest" className="btn btn-primary">
            Read the latest
          </a>
        }
      />

      <Section id="latest">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <article className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="flex h-40 items-end bg-gradient-to-br from-brand-900 via-brand-700 to-accent-500/70 p-6">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                  Featured
                </span>
              </div>
              <div className="p-6">
                <p className="text-[11px] text-ink-300">Editorial team · November 2026 · 8 min read</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-900">
                  {insights[0].title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  Most hotels do not have a purchasing problem; they have a receiving and consumption problem. This piece walks
                  through where margin leaks between the purchase order and the plate, and which three reports make the leak
                  visible in the first month.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {['Procurement', 'Cost control', 'Stores'].map((tag) => (
                    <span key={tag} className="rounded-full bg-surface-50 px-2.5 py-1 text-[10px] font-medium text-ink-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <div className="grid gap-5 sm:grid-cols-2">
              {insights.slice(1).map((post) => (
                <article key={post.title} className="card p-6">
                  <p className="text-[10px] text-ink-300">{post.author} · {post.date} · 5 min read</p>
                  <h3 className="mt-2 text-[15px] font-bold leading-snug text-brand-900">{post.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{post.excerpt}</p>
                  <p className="mt-4 text-[11px] font-semibold text-brand-600">Read the note →</p>
                </article>
              ))}
            </div>

            <article className="card p-6">
              <p className="text-[10px] text-ink-300">Editorial team · October 2026 · 6 min read</p>
              <h3 className="mt-2 text-[15px] font-bold text-brand-900">
                Night audit is a control, not a chore
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-600">
                Why the business date, the trial balance and the no-show policy belong in one run, and what goes wrong when
                each department closes on its own schedule.
              </p>
              <p className="mt-4 text-[11px] font-semibold text-brand-600">Read the note →</p>
            </article>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-line bg-surface-50 p-6">
              <h2 className="text-sm font-bold text-brand-900">Topics</h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {topics.map((topic) => (
                  <span key={topic} className="rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-medium text-ink-600">
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-brand-900 p-6 text-white">
              <p className="eyebrow eyebrow-accent">Newsletter</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight">One email a month.</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-white/60">
                Operating notes, benchmarks and what changed in the product. No drip sequence.
              </p>
              <form className="mt-4 space-y-2">
                <label className="sr-only" htmlFor="insights-email">Email address</label>
                <input
                  id="insights-email"
                  type="email"
                  placeholder="you@property.com"
                  className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-[12px] text-white placeholder:text-white/35 focus:border-accent-500 focus:outline-none"
                />
                <button type="submit" className="w-full rounded-lg bg-accent-500 px-3 py-2.5 text-[12px] font-semibold text-[#04211f]">
                  Subscribe
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-line p-6">
              <h2 className="text-sm font-bold text-brand-900">From the demo</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-ink-600">
                The reports referenced in these notes are visible in the operating demo, using a live sample property.
              </p>
              <a href="/app/reports" className="mt-3 inline-block text-[11px] font-semibold text-brand-600">
                Open reports →
              </a>
            </div>
          </aside>
        </div>
      </Section>

      <CtaBand
        title="Get the monthly operating note."
        body="One email, written by the team that implements the system, not a content agency."
        primary={{ href: '/contact', label: 'Talk to the team' }}
        secondary={{ href: '/app', label: 'Open the demo' }}
      />
    </>
  );
}
