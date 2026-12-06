import Link from 'next/link';
import { AppNav } from '@/components/app-nav';
import { notifications, properties } from '@/lib/demo';

export function AppShell({ children }: { children: React.ReactNode }) {
  const activeProperty = properties[0];

  return (
    <div className="min-h-screen bg-surface-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col overflow-y-auto border-r border-white/10 bg-brand-950 px-3 py-5 text-white lg:flex">
        <Link href="/app" className="flex items-center justify-between px-2">
          <span className="flex items-baseline gap-1">
            <span className="text-base font-extrabold tracking-tight">IDS</span>
            <span className="text-base font-extrabold tracking-tight text-accent-500">NEXT</span>
          </span>
          <span className="rounded-full border border-white/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white/50">
            Ops
          </span>
        </Link>

        <details className="group mt-5 rounded-xl border border-white/10 bg-white/5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold">{activeProperty.name}</span>
              <span className="block text-[10px] text-white/40">
                {activeProperty.city} · {activeProperty.code}
              </span>
            </span>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 text-white/40">
              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </summary>
          <ul className="border-t border-white/10 p-1.5">
            {properties.map((property) => (
              <li key={property.id}>
                <span className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[12px] text-white/70 hover:bg-white/5">
                  <span>
                    {property.name}
                    <span className="block text-[10px] text-white/35">{property.rooms} rooms</span>
                  </span>
                  {property.id === activeProperty.id && <span className="text-accent-500">✓</span>}
                </span>
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-6 flex-1">
          <AppNav />
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
          <div className="rounded-xl bg-accent-500/10 px-3 py-2.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent-500">Demo workspace</p>
            <p className="mt-1 text-[11px] leading-relaxed text-white/50">
              Sample property data. No live bookings or payments.
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-medium text-white/55 hover:bg-white/5 hover:text-white"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M10 3H3v10h7M7 8h7M11 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to website
          </Link>
          <div className="flex items-center gap-2.5 px-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-[11px] font-bold text-[#04211f]">
              AR
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-semibold">Arun Rao</span>
              <span className="block text-[10px] text-white/40">General manager</span>
            </span>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 md:px-8">
            <details className="relative lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-brand-900 [&::-webkit-details-marker]:hidden">
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Menu
              </summary>
              <div className="absolute left-0 top-full z-40 mt-2 max-h-[calc(100vh-5.5rem)] w-[min(86vw,320px)] overflow-y-auto rounded-xl border border-line bg-brand-950 p-3 shadow-2xl">
                <details className="rounded-lg border border-white/10 bg-white/5 p-3 text-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold [&::-webkit-details-marker]:hidden">
                    {activeProperty.name}
                    <span className="text-[10px] text-white/40">{activeProperty.rooms} rooms</span>
                  </summary>
                  <ul className="mt-2 space-y-1 border-t border-white/10 pt-2">
                    {properties.map((property) => (
                      <li key={property.id} className="text-[11px] text-white/55">
                        {property.name} · {property.city}
                      </li>
                    ))}
                  </ul>
                </details>
                <div className="mt-4">
                  <AppNav />
                </div>
                <Link href="/" className="mt-4 block border-t border-white/10 pt-3 text-[12px] text-white/55">
                  Back to website
                </Link>
              </div>
            </details>

            <div className="hidden items-center gap-2 text-[11px] text-ink-300 md:flex">
              <span className="font-semibold text-ink-600">{activeProperty.name}</span>
              <span aria-hidden="true">/</span>
              <span>Sunday, 6 December 2026</span>
              <span aria-hidden="true">/</span>
              <span className="rounded-full bg-surface-50 px-2 py-0.5 font-medium text-ink-600">Business date 06 Dec</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <label className="relative hidden sm:block">
                <span className="sr-only">Search guests, reservations and rooms</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-300"
                >
                  <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <input
                  className="h-9 w-52 rounded-lg border border-line bg-surface-50 pl-8 pr-3 text-xs outline-none focus:border-brand-600 md:w-64"
                  placeholder="Search guest, room, booking…"
                  type="search"
                />
              </label>

              <span className="hidden rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-semibold text-ink-600 lg:inline-flex">
                Demo data
              </span>

              <details className="relative">
                <summary
                  aria-label="Notifications"
                  className="relative flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-lg border border-line text-ink-600 hover:bg-surface-50 [&::-webkit-details-marker]:hidden"
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M5 8a5 5 0 0 1 10 0c0 4 1.5 5.5 1.5 5.5h-13S5 12 5 8Z" strokeLinejoin="round" />
                    <path d="M8 16.5a2 2 0 0 0 4 0" strokeLinecap="round" />
                  </svg>
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
                </summary>
                <div className="absolute right-0 top-full mt-2 w-[min(88vw,340px)] rounded-xl border border-line bg-white p-2 shadow-2xl">
                  <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink-300">
                    Notifications
                  </p>
                  <ul className="divide-y divide-line">
                    {notifications.map((item) => (
                      <li key={item.title} className="px-3 py-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-brand-900">{item.title}</p>
                          <span className="text-[10px] text-ink-300">{item.time}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-ink-600">{item.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-[11px] font-bold text-white">
                AR
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1360px] px-4 py-6 md:px-8 md:py-8">{children}</main>

        <footer className="mx-auto flex w-full max-w-[1360px] flex-col gap-2 border-t border-line px-4 py-5 text-[11px] text-ink-300 md:flex-row md:items-center md:justify-between md:px-8">
          <p>Demo workspace · sample data only · not connected to a live property</p>
          <Link href="/support" className="font-medium text-ink-600 hover:text-brand-900">
            Support and training
          </Link>
        </footer>
      </div>
    </div>
  );
}
