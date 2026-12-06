import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero, Section, SectionHeading } from '@/components/site-page';
import { appNavGroups } from '@/lib/app-nav';

export const metadata: Metadata = {
  title: 'The operating platform',
  description:
    'Every screen in the hotel operating platform: front desk, rooms, housekeeping, revenue, outlets, finance and owner reporting.',
};

const moduleDetails: Record<string, string> = {
  '/app': 'The shift dashboard: occupancy, arrivals, departures, revenue, room status and what needs attention.',
  '/app/owner': 'Portfolio performance, GOP, owner distribution and the decisions waiting on the owner.',
  '/app/reports': 'Daily flash, management reports, segment mix and scheduled exports.',
  '/app/reservations': 'Every booking on one calendar and list, with groups, blocks and waitlists.',
  '/app/front-desk': 'Arrivals, departures, walk-ins and in-house guests, with the room assignment flow.',
  '/app/rooms': 'Live floor board, room types, out-of-order rooms and device status.',
  '/app/housekeeping': 'Task board, attendant productivity, inspections and lost and found.',
  '/app/guests': 'One guest profile across rooms, dining, spa and events, with preferences and consent.',
  '/app/billing': 'Guest and city-ledger folios, split charges, payments, tax invoices and night audit.',
  '/app/rates': 'Rate calendar, derived plans, restrictions, parity and channel push.',
  '/app/channels': 'OTA, GDS and direct performance, mapping health and sync activity.',
  '/app/pos': 'Restaurant, bar, poolside and in-room dining with live orders and menu margin.',
  '/app/banquets': 'Enquiry pipeline, venue utilisation, event orders and departmental handoffs.',
  '/app/spa': 'Appointments, therapists, rooms, packages, memberships and retail stock.',
  '/app/finance': 'Departmental P&L, receivables, payables, cost control and month-end close.',
  '/app/procurement': 'Purchase orders, approvals, receiving, stock alerts and supplier scorecards.',
  '/app/staff': 'Rosters, attendance, department cover, compliance and payroll inputs.',
  '/app/settings': 'Property profile, business date, roles, taxes, integrations and audit.',
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="The platform"
        title="One operating system, eighteen screens your team actually opens."
        description="Not a feature list. Every screen below is built in the demo with a working property, so you can judge the workflow rather than a slide."
        actions={
          <>
            <Link href="/app" className="btn btn-primary">
              Open the live demo
            </Link>
            <Link href="/pricing" className="btn border border-line bg-white text-brand-900 hover:border-brand-600">
              See pricing
            </Link>
          </>
        }
        aside={
          <div className="grid grid-cols-3 gap-4 rounded-2xl border border-line bg-white p-6">
            <div>
              <p className="text-2xl font-extrabold text-brand-900">18</p>
              <p className="mt-1 text-[11px] text-ink-600">operating screens</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-brand-900">148</p>
              <p className="mt-1 text-[11px] text-ink-600">rooms in the demo</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-brand-900">1</p>
              <p className="mt-1 text-[11px] text-ink-600">guest record</p>
            </div>
          </div>
        }
      />

      {appNavGroups.map((group, index) => (
        <section key={group.title} className={index % 2 === 1 ? 'border-y border-line bg-surface-50' : ''}>
          <div className="container-page py-14 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{`0${index + 1}`} · {group.title}</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-brand-900 md:text-3xl">{group.title}</h2>
              </div>
              <p className="text-xs text-ink-300">{group.items.length} screens</p>
            </div>
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="card group flex flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-600/30 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-bold text-brand-900">{item.label}</h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-300 group-hover:text-accent-500">
                      Open
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink-600">{moduleDetails[item.href]}</p>
                  <span className="mt-4 text-[11px] font-semibold text-brand-600 group-hover:text-accent-500">
                    View screen →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <Section>
        <SectionHeading
          eyebrow="How it fits together"
          title="A screen is only useful if the record behind it is shared."
          body="The screens above are not separate apps. A room status change, a folio charge, a rate edit and an owner figure all come from the same operating record."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'One guest record',
              body: 'Rooms, dining, spa and events write to one profile, one folio and one consent record.',
            },
            {
              title: 'One business date',
              body: 'The night audit controls the date for every department, so reports cannot drift apart.',
            },
            {
              title: 'One ledger',
              body: 'Departmental revenue, taxes, payments and city ledger reconcile to the general ledger.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl bg-brand-900 p-6 text-white">
              <h3 className="text-sm font-bold">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Walk the whole platform, not a curated tour."
        body="The demo sidebar exposes every screen. Use it the way a duty manager would on a Sunday shift."
      />
    </>
  );
}
