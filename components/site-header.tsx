import Link from 'next/link';
import { verticals } from '@/lib/content';

const companyLinks = [
  { label: 'About us', href: '/about' },
  { label: 'Customer stories', href: '/testimonials' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
  { label: 'Partners', href: '/partners' },
  { label: 'Security', href: '/security' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-baseline gap-1.5" aria-label="IDS Next home">
          <span className="text-lg font-extrabold tracking-tight text-brand-900">IDS</span>
          <span className="text-lg font-extrabold tracking-tight text-accent-500">NEXT</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900"
            >
              Solutions
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" className="mt-0.5">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <div className="invisible absolute left-0 top-full w-[600px] rounded-2xl border border-line bg-white p-4 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-2">
                {verticals.map((vertical) => (
                  <div key={vertical.slug} className="rounded-xl p-3 hover:bg-surface-50">
                    <Link href={`/${vertical.slug}`} className="text-sm font-bold text-brand-900 hover:text-brand-600">
                      {vertical.name}
                    </Link>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink-600">{vertical.blurb}</p>
                    <ul className="mt-2.5 space-y-1.5">
                      {vertical.products.map((product) => (
                        <li key={product.href}>
                          <Link href={product.href} className="text-[11px] font-medium text-brand-600 hover:text-accent-500">
                            {product.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between rounded-lg bg-surface-50 px-3 py-2">
                <span className="text-[11px] text-ink-600">See every module in the demo</span>
                <Link href="/platform" className="text-[11px] font-semibold text-brand-600">
                  Platform overview →
                </Link>
              </div>
            </div>
          </div>

          <Link href="/platform" className="rounded-full px-3 py-2 text-[13px] font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900">
            Platform
          </Link>
          <Link href="/pricing" className="rounded-full px-3 py-2 text-[13px] font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900">
            Pricing
          </Link>
          <Link href="/integrations" className="rounded-full px-3 py-2 text-[13px] font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900">
            Integrations
          </Link>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900"
            >
              Company
              <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" className="mt-0.5">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <div className="invisible absolute left-0 top-full w-56 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {companyLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-[13px] font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/support" className="px-2 text-[13px] font-semibold text-ink-600 hover:text-brand-900">
            Support
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-line px-4 py-2 text-[13px] font-semibold text-brand-900 hover:border-brand-600"
          >
            Request demo
          </Link>
          <Link
            href="/app"
            className="rounded-full bg-accent-500 px-4 py-2 text-[13px] font-semibold text-[#04211f] hover:bg-[#00918f]"
          >
            Open demo
          </Link>
        </div>

        <details className="relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-brand-900 [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-3 max-h-[calc(100vh-5.5rem)] w-[min(90vw,360px)] overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-300">Solutions</p>
            <ul className="mt-2 space-y-3">
              {verticals.map((vertical) => (
                <li key={vertical.slug}>
                  <Link href={`/${vertical.slug}`} className="text-sm font-semibold text-brand-900">
                    {vertical.name}
                  </Link>
                  <ul className="mt-1 space-y-1 border-l border-line pl-3">
                    {vertical.products.map((product) => (
                      <li key={product.href}>
                        <Link href={product.href} className="text-[12px] text-ink-600">
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 border-t border-line pt-4">
              {[
                { label: 'Platform', href: '/platform' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Integrations', href: '/integrations' },
                { label: 'Customer stories', href: '/testimonials' },
                { label: 'Insights', href: '/insights' },
                { label: 'About', href: '/about' },
                { label: 'Careers', href: '/careers' },
                { label: 'Partners', href: '/partners' },
                { label: 'Security', href: '/security' },
                { label: 'Support', href: '/support' },
                { label: 'Contact', href: '/contact' },
                { label: 'Book a room', href: '/book' },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="text-[12px] font-medium text-ink-600">
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <Link href="/app" className="flex items-center justify-center rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-[#04211f]">
                Open the live demo
              </Link>
              <Link href="/contact" className="flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold text-brand-900">
                Request a demo
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
