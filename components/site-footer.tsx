import Link from 'next/link';
import { verticals } from '@/lib/content';

export function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-extrabold tracking-tight">
              IDS<span className="text-accent-500">NEXT</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Cloud hospitality software for hotels, restaurants, wellness and banquet operations.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              2nd Floor, MFAR Green Heart, Phase IV Building,
              <br />
              Manyata Tech Park, Nagawara,
              <br />
              Bengaluru 560045, India
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Solutions</p>
            <ul className="mt-4 space-y-2.5">
              {verticals.map((vertical) => (
                <li key={vertical.slug}>
                  <Link href={`/${vertical.slug}`} className="text-sm text-white/75 hover:text-white">
                    {vertical.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Company</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'About us', href: '/about' },
                { label: 'Integrations', href: '/integrations' },
                { label: 'Customer stories', href: '/testimonials' },
                { label: 'Insights', href: '/insights' },
                { label: 'Careers', href: '/careers' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/75 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <span className="block text-xs text-white/45">Sales</span>
                <a href="tel:+919916134605" className="hover:text-white">
                  +91 9916 134 605
                </a>
              </li>
              <li>
                <span className="block text-xs text-white/45">Global support</span>
                <a href="tel:+918067670202" className="hover:text-white">
                  +91 80 6767 0202
                </a>
              </li>
              <li>
                <a href="mailto:sales@idsnext.com" className="hover:text-white">
                  sales@idsnext.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>Practice rebuild for layout study. Content and brand belong to their owner.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white/80">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white/80">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
