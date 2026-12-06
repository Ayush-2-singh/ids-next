import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, CheckList, PageHero, Section, SectionHeading } from '@/components/site-page';
import { products, productBySlug } from '@/lib/content';

type ProductPageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug.split('/') }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug.get(slug.join('/'));
  if (!product) return { title: 'Product not found' };
  return { title: product.name, description: product.summary };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = productBySlug.get(slug.join('/'));
  if (!product) notFound();

  const verticalSlug = product.vertical.toLowerCase();
  const related = products.filter((item) => item.vertical === product.vertical && item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${product.vertical} · ${product.tagline}`}
        title={product.name}
        description={product.summary}
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Request a demo
            </Link>
            <Link href="/app" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              See it in the demo
            </Link>
          </>
        }
        aside={
          <div className="rounded-2xl border border-line bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-300">At a glance</p>
            <dl className="mt-4 space-y-3 text-[13px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-600">Built for</dt>
                <dd className="text-right font-medium text-brand-900">{product.vertical}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-600">Deployment</dt>
                <dd className="text-right font-medium text-brand-900">Cloud, browser and mobile</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-600">Shared record</dt>
                <dd className="text-right font-medium text-brand-900">Guest, folio and ledger</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-600">Available in</dt>
                <dd className="text-right font-medium text-brand-900">Professional and above</dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-line pt-4">
              <Link href={`/${verticalSlug}`} className="text-xs font-semibold text-brand-600">
                Explore the {product.vertical.toLowerCase()} solution →
              </Link>
            </div>
          </div>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="What it does" title="The parts your team touches every day." />
            <div className="mt-8">
              <CheckList items={product.bullets} />
            </div>
            <div className="mt-8 rounded-xl bg-surface-50 p-5 text-sm leading-relaxed text-ink-600">
              This module writes to the same folio and ledger as the rest of the platform. A charge raised here is visible at
              the front desk, in the night audit and in the owner pack without an export.
            </div>
          </div>

          <div>
            <p className="eyebrow">In the flow</p>
            <ol className="mt-5 space-y-5">
              {product.workflow.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-brand-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <section className="border-y border-line bg-surface-50">
          <div className="container-page py-16">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-900">Works with</h2>
              <Link href={`/${verticalSlug}`} className="text-sm font-semibold text-brand-600">
                All {product.vertical.toLowerCase()} products →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/products/${item.slug}`} className="card p-5 hover:shadow-lg">
                  <p className="text-sm font-bold text-brand-900">{item.name}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{item.tagline}</p>
                  <span className="mt-3 block text-[11px] font-semibold text-brand-600">View product →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={`See ${product.name} with real shift data.`}
        body="The demo uses a 148-room property, so you can walk the screens before a sales call."
      />
    </>
  );
}
