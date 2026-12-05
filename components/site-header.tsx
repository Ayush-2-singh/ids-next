import Link from 'next/link';
import { verticals } from '@/lib/content';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-1.5" aria-label="IDS Next home">
          <span className="text-lg font-extrabold tracking-tight text-brand-900">IDS</span>
          <span className="text-lg font-extrabold tracking-tight text-accent-500">NEXT</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {verticals.map((vertical) => (
            <div key={vertical.slug} className="group relative">
              <Link
                href={`/${vertical.slug}`}
                className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900"
              >
                {vertical.name}
                <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true" className="mt-0.5">
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </Link>
              <div className="invisible absolute left-0 top-full w-80 rounded-2xl border border-line bg-white p-5 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <p className="text-sm text-ink-600">{vertical.blurb}</p>
                <ul className="mt-4 space-y-2">
                  {vertical.products.map((product) => (
                    <li key={product.href}>
                      <Link
                        href={product.href}
                        className="text-sm font-medium text-brand-900 hover:text-brand-600"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <Link
            href="/integrations"
            className="rounded-full px-3 py-2 text-sm font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900"
          >
            Integrations
          </Link>
          <Link
            href="/about"
            className="rounded-full px-3 py-2 text-sm font-medium text-ink-600 hover:bg-surface-50 hover:text-brand-900"
          >
            Company
          </Link>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link href="/support" className="text-sm font-semibold text-ink-600 hover:text-brand-900">
            Support
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-[#04211f] hover:bg-[#00918f]"
          >
            Request a demo
          </Link>
        </div>

        <details className="relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-brand-900 [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <div className="absolute right-0 mt-3 w-[min(88vw,340px)] rounded-2xl border border-line bg-white p-5 shadow-xl">
            <ul className="space-y-3">
              {verticals.map((vertical) => (
                <li key={vertical.slug}>
                  <Link href={`/${vertical.slug}`} className="font-semibold text-brand-900">
                    {vertical.name}
                  </Link>
                  <ul className="mt-1 space-y-1 border-l border-line pl-3">
                    {vertical.products.slice(0, 3).map((product) => (
                      <li key={product.href}>
                        <Link href={product.href} className="text-sm text-ink-600">
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              <li className="border-t border-line pt-3">
                <Link href="/integrations" className="text-sm font-medium text-ink-600">
                  Integrations
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm font-medium text-ink-600">
                  Company
                </Link>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 flex items-center justify-center rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-[#04211f]"
            >
              Request a demo
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
