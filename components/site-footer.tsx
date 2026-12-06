import Link from 'next/link';
import { verticals } from '@/lib/content';

export function SiteFooter() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1fr]">
          <div>
            <p className="text-lg font-extrabold tracking-tight">
              IDS<span className="text-accent-500">NEXT</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Cloud hospitality software for hotels, restaurants, wellness and banquet operations, with one operating record
              from the front desk to the owner pack.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-white/65">
              2nd Floor, MFAR Green Heart, Phase IV Building,
              <br />
              Manyata Tech Park, Nagawara,
              <br />
              Bengaluru 560045, India
            </p>
            <div className="mt-5 space-y-1.5 text-sm">
              <a href="tel:+919916134605" className="block text-white/75 hover:text-white">
                +91 9916 134 605 · Sales
              </a>
              <a href="tel:+918067670202" className="block text-white/75 hover:text-white">
                +91 80 6767 0202 · Support
              </a>
              <a href="mailto:sales@idsnext.com" className="block text-white/75 hover:text-white">
                sales@idsnext.com
              </a>
            </div>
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
              <li>
                <Link href="/products/fortunenext" className="text-sm text-white/75 hover:text-white">
                  FortuneNext PMS
                </Link>
              </li>
              <li>
                <Link href="/book" className="text-sm text-white/75 hover:text-white">
                  Direct booking engine
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">The product</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'Platform overview', href: '/platform' },
                { label: 'Today dashboard', href: '/app' },
                { label: 'Front desk', href: '/app/front-desk' },
                { label: 'Housekeeping', href: '/app/housekeeping' },
                { label: 'Owner view', href: '/app/owner' },
                { label: 'Reports', href: '/app/reports' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Integrations', href: '/integrations' },
                { label: 'Security', href: '/security' },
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
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Company</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'About us', href: '/about' },
                { label: 'Customer stories', href: '/testimonials' },
                { label: 'Insights', href: '/insights' },
                { label: 'Careers', href: '/careers' },
                { label: 'Partners', href: '/partners' },
                { label: 'Contact', href: '/contact' },
                { label: 'Support', href: '/support' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/75 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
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
            <Link href="/app" className="hover:text-white/80">
              Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
