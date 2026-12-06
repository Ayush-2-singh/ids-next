import Link from 'next/link';
import { Card, PageHeader, Pill } from '@/components/app-ui';
import { settingsSections } from '@/lib/demo';

const activeIntegrations = [
  { name: 'SiteMinder channel manager', type: 'Distribution', status: 'Connected' },
  { name: 'Razorpay payments', type: 'Payments', status: 'Connected' },
  { name: 'Onity door locks', type: 'Access', status: 'Connected' },
  { name: 'Tally Prime', type: 'Accounting', status: 'Needs mapping' },
  { name: 'WhatsApp Business', type: 'Guest messaging', status: 'Connected' },
  { name: 'IDeaS revenue management', type: 'Revenue', status: 'Trial' },
];

const roles = [
  { role: 'General manager', scope: 'All modules', users: 2 },
  { role: 'Front office manager', scope: 'Front office, billing, reports', users: 4 },
  { role: 'Front desk agent', scope: 'Front desk, reservations, billing', users: 12 },
  { role: 'Housekeeping supervisor', scope: 'Rooms, housekeeping', users: 3 },
  { role: 'F&B manager', scope: 'POS, banquets, procurement', users: 3 },
  { role: 'Finance', scope: 'Billing, finance, procurement, reports', users: 4 },
];

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Settings"
        description="Property configuration, roles, taxes, outlets and integrations. Changes are audited against the signed-in user."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Audit log
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              Save changes
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {settingsSections.map((section, index) => (
          <div key={section.name} id={`section-${index}`} className="rounded-xl border border-line bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[13px] font-bold text-brand-900">{section.name}</h2>
              <Pill tone="neutral">{section.count}</Pill>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-ink-600">{section.body}</p>
            <span className="mt-3 inline-block text-[11px] font-semibold text-brand-600">Manage →</span>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Property profile" subtitle="Legal and operating details used on invoices and reports">
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Property name</span>
              <input className="app-input" defaultValue="The Grand Meridian" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Property code</span>
              <input className="app-input" defaultValue="BLR-01" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Address</span>
              <input className="app-input" defaultValue="12 Residency Road, Bengaluru 560025, Karnataka, India" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Currency</span>
              <select className="app-input" defaultValue="INR">
                <option value="INR">INR · Indian rupee</option>
                <option value="USD">USD · US dollar</option>
                <option value="AED">AED · UAE dirham</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Time zone</span>
              <select className="app-input" defaultValue="ist">
                <option value="ist">Asia/Kolkata (IST)</option>
                <option value="gst">Asia/Dubai (GST)</option>
                <option value="sgt">Asia/Singapore (SGT)</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">GSTIN</span>
              <input className="app-input" defaultValue="29AABCM1234D1Z5" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Business date</span>
              <input className="app-input" defaultValue="06 Dec 2026" readOnly />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Check-in / check-out</span>
              <input className="app-input" defaultValue="14:00 / 12:00" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold text-ink-600">Rooms</span>
              <input className="app-input" defaultValue="148" readOnly />
            </label>
          </div>
        </Card>

        <div className="space-y-5">
          <Card title="Business date" subtitle="Controlled by night audit">
            <div className="p-5">
              <p className="text-[28px] font-extrabold tracking-tight text-brand-900">06 Dec 2026</p>
              <p className="mt-1 text-[11px] text-ink-300">Opened at 00:12 by Manoj Kumar</p>
              <div className="mt-4 flex items-center justify-between rounded-lg bg-surface-50 px-3 py-2.5">
                <span className="text-[11px] text-ink-600">Next audit</span>
                <Pill tone="info">23:30 today</Pill>
              </div>
            </div>
          </Card>

          <Card title="Data and region" subtitle="Where this property lives">
            <dl className="space-y-3 p-5 text-[11px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">Hosting region</dt>
                <dd className="text-ink-600">Mumbai, India</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">Backups</dt>
                <dd className="text-ink-600">Encrypted, 35-day retention</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">Last recovery test</dt>
                <dd className="text-ink-600">18 Nov 2026 · passed</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-300">Data processing</dt>
                <dd className="text-ink-600">DPA signed</dd>
              </div>
            </dl>
          </Card>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Roles and access" subtitle="Role templates applied at this property" action={<Pill tone="neutral">42 users</Pill>}>
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Scope</th>
                  <th className="num">Users</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role.role}>
                    <td className="font-medium">{role.role}</td>
                    <td className="text-ink-600">{role.scope}</td>
                    <td className="num">{role.users}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Integrations" subtitle="Connected services" action={<Pill tone="success">11 active</Pill>}>
          <ul className="divide-y divide-line">
            {activeIntegrations.map((integration) => (
              <li key={integration.name} className="flex items-center justify-between gap-3 px-5 py-3">
                <div>
                  <p className="text-[12px] font-medium text-brand-900">{integration.name}</p>
                  <p className="text-[10px] text-ink-300">{integration.type}</p>
                </div>
                <Pill tone={integration.status === 'Connected' ? 'success' : integration.status === 'Trial' ? 'info' : 'warning'}>
                  {integration.status}
                </Pill>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="rounded-xl border border-dashed border-line bg-surface-50 p-5">
        <p className="text-[12px] font-semibold text-brand-900">This is a product demo</p>
        <p className="mt-1 max-w-3xl text-[11px] leading-relaxed text-ink-600">
          The operating screens use sample data for one property. Nothing here writes to a live system, takes a payment or
          sends a message. To see the same flows with your own rooms, rates and outlets,{' '}
          <Link href="/contact" className="font-semibold text-brand-600">talk to the team</Link>.
        </p>
      </div>
    </div>
  );
}
