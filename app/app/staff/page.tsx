import { Card, Kpi, PageHeader, Pill, Progress, statusTone } from '@/components/app-ui';
import { attendance, staffShifts } from '@/lib/demo';

const departments = [
  { name: 'Front office', onDuty: 9, budget: 10, overtime: '2.1%' },
  { name: 'Housekeeping', onDuty: 14, budget: 16, overtime: '4.6%' },
  { name: 'Food and beverage', onDuty: 18, budget: 20, overtime: '3.2%' },
  { name: 'Kitchen', onDuty: 11, budget: 12, overtime: '1.8%' },
  { name: 'Engineering', onDuty: 4, budget: 4, overtime: '0.0%' },
  { name: 'Sales and events', onDuty: 3, budget: 4, overtime: '0.9%' },
];

export default function StaffPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Team and rosters"
        description="Shifts, attendance, department cover and payroll inputs for the current week."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Publish next week
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              Add shift
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="On duty now" value="59" delta="3 starting soon" note="all departments" accent="neutral" />
        <Kpi label="Shifts today" value="72" delta="6 open" note="to cover" accent="neutral" />
        <Kpi label="Overtime" value="3.2%" delta="−0.4 pts" note="of payroll" />
        <Kpi label="Open roles" value="5" delta="2 interviews" note="this week" accent="neutral" />
        <Kpi label="Attendance" value="96.4%" delta="+0.8 pts" note="last 30 days" />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {attendance.map((item) => (
          <div key={item.label} className="rounded-xl border border-line bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">{item.label}</p>
              <Pill tone={item.tone}>{item.value} staff</Pill>
            </div>
            <p className="mt-2 text-[22px] font-extrabold text-brand-900">{item.value}</p>
            <p className="mt-1 text-[11px] text-ink-300">Scheduled for the day shift</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Today’s roster" subtitle="Sunday, 6 December · selected shifts" action={<Pill tone="info">6 of 72</Pill>}>
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Team member</th>
                  <th>Role</th>
                  <th>Shift</th>
                  <th>Area</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {staffShifts.map((shift) => (
                  <tr key={shift.name}>
                    <td className="font-semibold text-brand-900">{shift.name}</td>
                    <td className="text-ink-600">{shift.role}</td>
                    <td className="whitespace-nowrap">{shift.shift}</td>
                    <td className="text-ink-600">{shift.area}</td>
                    <td><Pill tone={statusTone(shift.status)}>{shift.status}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Open shifts" subtitle="Needs cover before service">
          <ul className="divide-y divide-line">
            {[
              { role: 'Front desk agent', shift: '14:00 – 22:00', note: 'No confirmed cover', tone: 'danger' as const },
              { role: 'Commis chef', shift: '11:00 – 23:00', note: 'Agency cover requested', tone: 'warning' as const },
              { role: 'Housekeeping attendant', shift: '07:00 – 15:00', note: '2 rooms short', tone: 'warning' as const },
              { role: 'Night auditor', shift: '23:00 – 07:00', note: 'Manoj on leave', tone: 'info' as const },
            ].map((shift) => (
              <li key={shift.role} className="px-5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-brand-900">{shift.role}</p>
                  <Pill tone={shift.tone}>Open</Pill>
                </div>
                <p className="mt-0.5 text-[10px] text-ink-300">{shift.shift} · {shift.note}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Department cover" subtitle="On duty against budget">
          <ul className="divide-y divide-line">
            {departments.map((department) => (
              <li key={department.name} className="px-5 py-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium text-ink-600">{department.name}</span>
                  <span className="text-ink-300">
                    {department.onDuty}/{department.budget} · OT {department.overtime}
                  </span>
                </div>
                <div className="mt-2"><Progress value={(department.onDuty / department.budget) * 100} /></div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Compliance and training" subtitle="Items due in the next 30 days">
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Owner</th>
                  <th>Due</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { item: 'Food safety refresher', owner: 'Kitchen · 14 staff', due: '12 Dec', status: 'Scheduled' },
                  { item: 'Fire drill', owner: 'Engineering', due: '15 Dec', status: 'Pending' },
                  { item: 'POS allergy workflow', owner: 'F&B · 22 staff', due: '18 Dec', status: 'In progress' },
                  { item: 'First aid certification', owner: 'Front office · 4', due: '22 Dec', status: 'Pending' },
                  { item: 'POSH awareness module', owner: 'All departments', due: '31 Dec', status: '58% done' },
                ].map((row) => (
                  <tr key={row.item}>
                    <td className="font-medium">{row.item}</td>
                    <td className="text-ink-600">{row.owner}</td>
                    <td className="whitespace-nowrap">{row.due}</td>
                    <td><Pill tone={statusTone(row.status)}>{row.status}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Card title="Payroll inputs" subtitle="Week ending 7 December">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Regular hours', value: '3,842', note: 'all departments' },
            { label: 'Overtime hours', value: '124', note: '3.2% of payroll' },
            { label: 'Leave taken', value: '86 hrs', note: '12 approved requests' },
            { label: 'Estimated payroll', value: '₹ 18.4L', note: 'excl. statutory' },
          ].map((item) => (
            <div key={item.label} className="bg-white p-4">
              <p className="text-[10px] uppercase tracking-wide text-ink-300">{item.label}</p>
              <p className="mt-1 text-[18px] font-extrabold text-brand-900">{item.value}</p>
              <p className="mt-0.5 text-[10px] text-ink-300">{item.note}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
