import { Card, Kpi, PageHeader, Pill, Progress, statusTone } from '@/components/app-ui';
import { housekeepingTasks } from '@/lib/demo';

const columns = ['Pending', 'In progress', 'Done'] as const;

const columnTone = {
  Pending: 'border-t-amber-500',
  'In progress': 'border-t-sky-500',
  Done: 'border-t-emerald-500',
};

const attendants = [
  { name: 'Lakshmi R.', rooms: 14, done: 11, credits: 26 },
  { name: 'Mamta S.', rooms: 16, done: 14, credits: 31 },
  { name: 'Geeta P.', rooms: 12, done: 7, credits: 19 },
  { name: 'Ritu K.', rooms: 10, done: 6, credits: 15 },
];

export default function HousekeepingPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Housekeeping"
        description="Room status, cleaning tasks and inspections for the day shift. Updates appear on the front desk board immediately."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Print floor sheets
            </button>
            <button type="button" className="rounded-lg bg-accent-500 px-3.5 py-2 text-xs font-semibold text-[#04211f] hover:bg-[#00918f]">
              Assign task
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Kpi label="Rooms to clean" value="38" delta="22 done" note="16 remaining" />
        <Kpi label="Departure cleans" value="19" delta="11 done" note="8 pending" accent="neutral" />
        <Kpi label="Stayovers" value="24" delta="18 done" note="6 pending" />
        <Kpi label="Inspected" value="14" delta="+4" note="this shift" />
        <Kpi label="Average clean" value="22 min" delta="-3 min" note="vs last week" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((column) => {
          const tasks = housekeepingTasks.filter((task) => task.status === column);
          return (
            <section key={column} className={`rounded-xl border border-line border-t-[3px] bg-white ${columnTone[column]}`}>
              <div className="flex items-center justify-between px-4 py-3">
                <h2 className="text-[12px] font-bold text-brand-900">{column}</h2>
                <Pill tone={column === 'Done' ? 'success' : column === 'In progress' ? 'info' : 'warning'}>{tasks.length}</Pill>
              </div>
              <div className="space-y-2.5 px-3 pb-3">
                {tasks.map((task) => (
                  <div key={`${task.room}-${task.task}`} className="rounded-lg border border-line p-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13px] font-bold text-brand-900">Room {task.room}</span>
                      <Pill tone={task.priority === 'High' ? 'danger' : task.priority === 'Low' ? 'neutral' : 'info'}>
                        {task.priority}
                      </Pill>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-600">{task.task}</p>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-ink-300">
                      <span>{task.assignee}</span>
                      <span>{task.minutes > 0 ? `${task.minutes} min` : task.started}</span>
                    </div>
                  </div>
                ))}
                {tasks.length === 0 && <p className="px-2 py-6 text-center text-[11px] text-ink-300">Nothing here.</p>}
              </div>
            </section>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2" title="Task list" subtitle="All rooms in today’s board" action={<Pill tone="neutral">{housekeepingTasks.length} tasks</Pill>}>
          <div className="scroll-x">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Task</th>
                  <th>Attendant</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th className="num">Started</th>
                  <th className="num">Minutes</th>
                </tr>
              </thead>
              <tbody>
                {housekeepingTasks.map((task) => (
                  <tr key={`${task.room}-${task.task}`}>
                    <td className="font-semibold">{task.room}</td>
                    <td>{task.task}</td>
                    <td className="text-ink-600">{task.assignee}</td>
                    <td>
                      <Pill tone={task.priority === 'High' ? 'danger' : task.priority === 'Low' ? 'neutral' : 'info'}>{task.priority}</Pill>
                    </td>
                    <td>
                      <Pill tone={statusTone(task.status)}>{task.status}</Pill>
                    </td>
                    <td className="num text-ink-600">{task.started}</td>
                    <td className="num text-ink-600">{task.minutes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Attendant productivity" subtitle="Rooms and credits this shift">
          <ul className="divide-y divide-line">
            {attendants.map((attendant) => (
              <li key={attendant.name} className="px-5 py-3.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-brand-900">{attendant.name}</span>
                  <span className="text-ink-300">
                    {attendant.done}/{attendant.rooms} rooms
                  </span>
                </div>
                <div className="mt-2"><Progress value={(attendant.done / attendant.rooms) * 100} /></div>
                <p className="mt-1.5 text-[10px] text-ink-300">{attendant.credits} credits · 8-hour shift</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="Lost and found" subtitle="Open items logged by the team">
        <div className="scroll-x">
          <table className="data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Room</th>
                <th>Found</th>
                <th>Logged by</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Gold chain</td>
                <td>412</td>
                <td>06 Dec, 10:20</td>
                <td>Mamta S.</td>
                <td><Pill tone="warning">In custody</Pill></td>
              </tr>
              <tr>
                <td>Laptop charger</td>
                <td>308</td>
                <td>05 Dec, 18:40</td>
                <td>Lakshmi R.</td>
                <td><Pill tone="info">Guest contacted</Pill></td>
              </tr>
              <tr>
                <td>Sunglasses</td>
                <td>516</td>
                <td>04 Dec, 12:10</td>
                <td>Geeta P.</td>
                <td><Pill tone="success">Returned</Pill></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
