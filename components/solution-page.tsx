import Link from 'next/link';
import { CtaBand, FeatureGrid, PageHero, Section, SectionHeading } from '@/components/site-page';
import { productBySlug, type Solution } from '@/lib/content';

export function SolutionPage({ solution }: { solution: Solution }) {
  const solutionProducts = solution.productSlugs
    .map((slug) => productBySlug.get(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <>
      <PageHero
        eyebrow={solution.eyebrow}
        title={solution.headline}
        description={solution.summary}
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Request a {solution.name.toLowerCase()} demo
            </Link>
            <Link href="/app" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              Open the operating demo
            </Link>
          </>
        }
        aside={
          <dl className="grid grid-cols-3 gap-4 rounded-2xl border border-line bg-white p-6">
            {solution.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-xl font-extrabold tracking-tight text-brand-900 md:text-2xl">{stat.value}</dd>
                <dt className="mt-1 text-[11px] leading-snug text-ink-600">{stat.label}</dt>
              </div>
            ))}
          </dl>
        }
      />

      <Section>
        <SectionHeading eyebrow="What changes" title={`Built around how a ${solution.name.toLowerCase()} operation actually runs.`} />
        <FeatureGrid items={solution.points} columns={4} />
      </Section>

      <section className="border-y border-line bg-surface-50">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="eyebrow">The products</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900 md:text-4xl">
                Start with one module. Add the rest when the operation asks for it.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Every product below shares the guest record, the folio and the ledger. Nothing is re-keyed between the desk,
                the kitchen and finance.
              </p>
              <Link href="/pricing" className="btn btn-primary mt-8">
                See pricing
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {solutionProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <p className="text-[13px] font-bold text-brand-900">{product.name}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink-600">{product.tagline}</p>
                  <span className="mt-3 block text-[11px] font-semibold text-brand-600">View product →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section>
        <figure className="mx-auto max-w-3xl text-center">
          <blockquote className="text-2xl font-medium leading-relaxed tracking-tight text-brand-900 md:text-3xl">
            “{solution.quote.text}”
          </blockquote>
          <figcaption className="mt-5 text-sm text-ink-600">
            <span className="font-semibold text-brand-900">{solution.quote.name}</span> · {solution.quote.property}
          </figcaption>
        </figure>
      </Section>

      <CtaBand
        title={`Put the ${solution.name.toLowerCase()} workflow on screen.`}
        body="Open the demo and use the sidebar to move through the same modules a live property uses."
        primary={{ href: '/contact', label: 'Book a walkthrough' }}
      />
    </>
  );
}
