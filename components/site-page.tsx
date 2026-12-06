import Link from 'next/link';
import type { ReactNode } from 'react';
import { FlowerBackdrop } from '@/components/flowers';

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface-50">
      <FlowerBackdrop variant="light" className="hidden md:block" />
      <div className="container-page relative py-16 md:py-24">
        <div className={`grid gap-10 ${aside ? 'lg:grid-cols-[1.15fr_0.85fr] lg:items-center' : ''}`}>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-900 md:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">{description}</p>
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

export function Section({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`container-page py-16 md:py-24 ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900 md:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-lg leading-relaxed text-ink-600">{body}</p>}
    </div>
  );
}

export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { title: string; body: string }[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 2
      ? 'md:grid-cols-2'
      : columns === 4
        ? 'md:grid-cols-2 lg:grid-cols-4'
        : 'md:grid-cols-3';

  return (
    <div className={`mt-10 grid gap-5 ${grid}`}>
      {items.map((item) => (
        <div key={item.title} className="card p-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-100 text-brand-900">
            <span className="h-2 w-2 rounded-full bg-accent-500" />
          </span>
          <h3 className="mt-4 text-[15px] font-bold text-brand-900">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-ink-600">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-[11px] font-bold text-brand-900">
            ✓
          </span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({
  title = 'See the platform with your own rooms and rates.',
  body = 'A 30-minute walkthrough on sample data, then a sandbox property you can keep for two weeks. No card required.',
  primary = { href: '/contact', label: 'Request a demo' },
  secondary = { href: '/app', label: 'Open the live demo' },
}: {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="container-page pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-white md:px-12">
        <FlowerBackdrop />
        <div className="relative grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-center">
          <div>
            <p className="eyebrow eyebrow-accent">Next step</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65">{body}</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href={primary.href} className="btn btn-primary w-full">
              {primary.label}
            </Link>
            <Link href={secondary.href} className="btn btn-secondary w-full">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="container-page max-w-3xl py-16 md:py-24">
      <div className="space-y-6 text-[15px] leading-relaxed text-ink-600 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-brand-900 [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-brand-900 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink-900">
        {children}
      </div>
    </div>
  );
}
