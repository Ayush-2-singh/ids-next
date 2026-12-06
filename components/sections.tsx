import Link from 'next/link';
import { FlowerBackdrop } from '@/components/flowers';
import { differentiators, insights, stats, supportPoints, testimonials, verticals } from '@/lib/content';

const customerLogos = [
  'Northwind Hotels',
  'Coral Bay Resorts',
  'Urban Stay',
  'Alpine Inns',
  'Meridian Group',
  'The Grand Palms',
  'Lakeview Collection',
  'Serene Spas',
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #00a3a1 0, transparent 45%), radial-gradient(circle at 80% 0%, #12507a 0, transparent 40%)',
        }}
      />
      <FlowerBackdrop className="hidden md:block" />
      <div className="container-page relative grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow eyebrow-accent">Cloud hospitality platform</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
            Every property, every shift, one operating system.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Front office, point of sale, banquets, spa, finance and materials — connected, in the
            cloud, from a single property to a group of two hundred.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Request a demo
            </Link>
            <Link href="/app" className="btn btn-secondary">
              Open the live demo
            </Link>
          </div>
          <p className="mt-4 text-xs text-white/40">
            18 operating screens · sample 148-room property · no signup
          </p>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-wide text-white/45">Countries</dt>
              <dd className="mt-1 text-2xl font-bold">50+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-white/45">Properties</dt>
              <dd className="mt-1 text-2xl font-bold">220+ chains</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-white/45">Integrations</dt>
              <dd className="mt-1 text-2xl font-bold">350+</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Today · Group overview</span>
              <span className="rounded-full bg-accent-500/15 px-2.5 py-1 text-accent-500">Live</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { label: 'Occupancy', value: '84%', trend: '+6 pts' },
                { label: 'ADR', value: '₹ 7,420', trend: '+3.1%' },
                { label: 'F&B covers', value: '1,284', trend: '+9.4%' },
                { label: 'Open cases', value: '3', trend: '1 urgent' },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-brand-950/60 p-4">
                  <p className="text-xs text-white/45">{item.label}</p>
                  <p className="mt-2 text-xl font-bold">{item.value}</p>
                  <p className="mt-1 text-xs text-accent-500">{item.trend}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-brand-950/60 p-4">
              <p className="text-xs text-white/45">Arrivals to assign</p>
              <div className="mt-3 h-16 rounded-lg bg-gradient-to-r from-accent-500/35 via-accent-500/10 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Platform() {
  return (
    <section className="container-page py-20 md:py-24" id="platform">
      <div className="max-w-3xl">
        <p className="eyebrow">The platform</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
          One system for the whole property, or the modules you need first.
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink-600">
          Start at the front desk and add finance, procurement, payroll and spa as you grow. The same
          record follows the guest from booking to checkout to the ledger.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {verticals.map((vertical) => (
          <Link
            key={vertical.slug}
            href={`/${vertical.slug}`}
            className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-100 text-brand-900">
              <span className="h-2.5 w-2.5 rounded-full bg-accent-500" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-brand-900">{vertical.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{vertical.blurb}</p>
            <span className="mt-5 text-sm font-semibold text-brand-600 group-hover:text-accent-500">
              View solutions →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function DemoScreens() {
  const screens = [
    {
      label: 'Today',
      href: '/app',
      body: 'The shift dashboard: occupancy, arrivals, departures, revenue and what needs attention.',
    },
    {
      label: 'Front desk',
      href: '/app/front-desk',
      body: 'Arrivals, departures, walk-ins and in-house guests, with room assignment and desk notes.',
    },
    {
      label: 'Housekeeping',
      href: '/app/housekeeping',
      body: 'Task board, attendant productivity and inspections, connected to the room plan.',
    },
    {
      label: 'Point of sale',
      href: '/app/pos',
      body: 'Restaurant, bar and in-room dining orders, table status and menu margin.',
    },
    {
      label: 'Reports',
      href: '/app/reports',
      body: 'Daily flash, RevPAR trend, segment mix and scheduled exports from one ledger.',
    },
    {
      label: 'Owner view',
      href: '/app/owner',
      body: 'Portfolio performance, GOP, distributions and the decisions waiting on the owner.',
    },
  ];

  return (
    <section className="bg-brand-950 py-20 text-white md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-accent">Inside the platform</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Not screenshots. Open the screens.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              The demo runs on a sample 148-room property with real navigation, live-looking statuses and the
              same records behind every module. Start anywhere.
            </p>
          </div>
          <Link href="/platform" className="shrink-0 text-sm font-semibold text-white/70 hover:text-white">
            All 18 screens →
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screens.map((screen, index) => (
            <Link
              key={screen.href}
              href={screen.href}
              className="group rounded-xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20 hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between text-[10px] font-semibold text-white/35">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span className="transition group-hover:text-accent-500">Open ↗</span>
              </div>
              <h3 className="mt-3 text-base font-bold text-white">{screen.label}</h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/50">{screen.body}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/app" className="btn btn-primary">
            Enter the demo
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-white/65 hover:text-white">
            Or book a guided walkthrough →
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Logos() {
  const track = [...customerLogos, ...customerLogos];

  return (
    <section className="border-y border-line bg-surface-50 py-10" aria-label="Customers">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-ink-300">
        Trusted by brands around the world
      </p>
      <div className="mt-6 overflow-hidden">
        <div className="marquee-track">
          {track.map((name, index) => (
            <span
              key={`${name}-${index}`}
              className="shrink-0 text-base font-semibold text-ink-300"
              aria-hidden={index >= customerLogos.length}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Differentiators() {
  return (
    <section className="container-page py-20 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Why properties switch</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Built for hospitality operations in 50+ countries.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            The platform is opinionated about the things that actually break in a hotel: night audit,
            shift handover, multi-property rates and the month-end that follows all three.
          </p>
          <Link href="/about" className="btn btn-primary mt-8">
            How we work
          </Link>
        </div>

        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {differentiators.map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-bold text-brand-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="bg-brand-900 py-16 text-white md:py-20">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Leading by example</h2>
          <p className="max-w-sm text-sm text-white/60">
            Figures reflect the deployed estate across hotel, restaurant, wellness and banquet
            operations.
          </p>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-3xl font-extrabold tracking-tight text-accent-500">{stat.value}</dd>
              <dt className="mt-1 text-sm text-white/60">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Support() {
  return (
    <section className="container-page py-20 md:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Support</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Support that runs on the same clock as your front desk.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            Cases are triaged across time zones, with in-app escalation for anything that stops a
            check-in or a service.
          </p>
          <Link href="/support" className="btn btn-primary mt-8">
            Visit support
          </Link>
        </div>
        <ul className="grid gap-4">
          {supportPoints.map((point) => (
            <li key={point} className="card flex items-start gap-3 p-4">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 text-[11px] font-bold text-brand-900">
                ✓
              </span>
              <span className="text-sm text-ink-600">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Integrations() {
  return (
    <section className="container-page pb-20 md:pb-24">
      <div className="rounded-3xl bg-surface-50 px-6 py-14 text-center md:px-16">
        <p className="eyebrow">Integrations</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">
          350+ global technology integrations
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-600">
          Payments, channel managers, door locks, POS hardware, accounting and revenue management —
          connected through documented interfaces rather than one-off scripts.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/integrations" className="btn btn-primary">
            Browse integrations
          </Link>
          <Link
            href="/partners"
            className="btn border border-line bg-white text-brand-900 hover:border-brand-600"
          >
            Become a partner
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="border-y border-line bg-surface-50 py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Customer stories</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              What operators say after the migration.
            </h2>
          </div>
          <Link href="/testimonials" className="text-sm font-semibold text-brand-600 hover:text-accent-500">
            Show all testimonials →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={item.name} className="card flex h-full flex-col p-6">
              <blockquote className="text-sm leading-relaxed text-ink-900">“{item.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 text-xs text-ink-600">
                <span className="block font-semibold text-brand-900">{item.name}</span>
                {item.property}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section className="container-page py-20 md:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Industry insights</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            Notes from the properties we work with.
          </h2>
        </div>
        <Link href="/insights" className="text-sm font-semibold text-brand-600 hover:text-accent-500">
          More insights →
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {insights.map((post) => (
          <article key={post.href} className="card flex h-full flex-col p-6">
            <p className="text-xs text-ink-300">
              {post.author} · {post.date}
            </p>
            <h3 className="mt-3 text-lg font-bold leading-snug text-brand-900">
              <Link href={post.href} className="hover:text-brand-600">
                {post.title}
              </Link>
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{post.excerpt}</p>
            <Link href={post.href} className="mt-5 text-sm font-semibold text-brand-600">
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="container-page pb-20">
      <div className="relative grid gap-8 overflow-hidden rounded-3xl border border-line p-8 md:grid-cols-2 md:items-center md:p-12">
        <FlowerBackdrop variant="light" />
        <div className="relative">
          <h2 className="text-2xl font-extrabold tracking-tight md:text-3xl">Join the newsletter</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">
            One email a month on hospitality operations, technology and what is changing at the
            property level. Unsubscribe any time.
          </p>
        </div>
        <form className="relative flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="you@company.com"
            className="w-full rounded-full border border-line px-5 py-3 text-sm outline-none focus:border-brand-600"
          />
          <button type="submit" className="btn btn-primary shrink-0">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
