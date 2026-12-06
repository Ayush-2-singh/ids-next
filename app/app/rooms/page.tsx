import { Card, Legend, PageHeader, Pill, Progress } from '@/components/app-ui';
import { roomMix, rooms, type RoomStatus } from '@/lib/demo';

const statusStyle: Record<RoomStatus, { border: string; dot: string; label: string }> = {
  Occupied: { border: 'border-l-brand-600', dot: 'bg-brand-600', label: 'Occupied' },
  'Vacant clean': { border: 'border-l-emerald-500', dot: 'bg-emerald-500', label: 'Vacant clean' },
  'Vacant dirty': { border: 'border-l-amber-500', dot: 'bg-amber-500', label: 'Vacant dirty' },
  Inspected: { border: 'border-l-sky-500', dot: 'bg-sky-500', label: 'Inspected' },
  'Out of order': { border: 'border-l-rose-500', dot: 'bg-rose-500', label: 'Out of order' },
};

const floors = [2, 3, 4, 5];

const counts = (status: RoomStatus) => rooms.filter((room) => room.status === status).length;

export default function RoomsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Rooms"
        description="Live room status across the property. Changes at the desk appear here, and housekeeping updates flow back to the desk."
        actions={
          <>
            <button type="button" className="rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-brand-900 hover:border-brand-600">
              Print floor plan
            </button>
            <button type="button" className="rounded-lg bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700">
              Block a room
            </button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">Total rooms</p>
          <p className="mt-2 text-[22px] font-extrabold text-brand-900">148</p>
          <p className="mt-2 text-[11px] text-ink-300">Across 6 floors and 4 types</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">Occupied</p>
          <p className="mt-2 text-[22px] font-extrabold text-brand-900">125</p>
          <div className="mt-2"><Progress value={84} tone="brand" /></div>
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">Vacant clean</p>
          <p className="mt-2 text-[22px] font-extrabold text-brand-900">{counts('Vacant clean') + counts('Inspected')}</p>
          <div className="mt-2"><Progress value={60} /></div>
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">Waiting to clean</p>
          <p className="mt-2 text-[22px] font-extrabold text-brand-900">{counts('Vacant dirty')}</p>
          <div className="mt-2"><Progress value={25} tone="warning" /></div>
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">Out of order</p>
          <p className="mt-2 text-[22px] font-extrabold text-brand-900">{counts('Out of order')}</p>
          <p className="mt-2 text-[11px] text-rose-600">206 · AC compressor</p>
        </div>
      </div>

      <Card title="Room types" subtitle="Inventory and today’s pickup">
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
          {roomMix.map((type) => (
            <div key={type.type} className="rounded-lg border border-line p-3.5">
              <p className="text-[12px] font-semibold text-brand-900">{type.type}</p>
              <p className="mt-0.5 text-[11px] text-ink-300">
                {type.occupied} of {type.total} occupied
              </p>
              <div className="mt-2"><Progress value={(type.occupied / type.total) * 100} tone="brand" /></div>
              <p className="mt-2 text-[11px] text-ink-600">BAR from ₹ {type.rate.toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-brand-900">Floor board</h2>
        <Legend
          items={[
            { label: 'Occupied', color: '#12507a' },
            { label: 'Vacant clean', color: '#10b981' },
            { label: 'Vacant dirty', color: '#f59e0b' },
            { label: 'Inspected', color: '#0ea5e9' },
            { label: 'Out of order', color: '#f43f5e' },
          ]}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {floors.map((floor) => (
          <section key={floor} className="rounded-xl border border-line bg-white p-3">
            <div className="flex items-center justify-between px-1 pb-2.5">
              <h3 className="text-[12px] font-bold text-brand-900">Floor {floor}</h3>
              <span className="text-[10px] text-ink-300">
                {rooms.filter((room) => room.floor === floor).length} rooms
              </span>
            </div>
            <div className="space-y-2">
              {rooms
                .filter((room) => room.floor === floor)
                .map((room) => {
                  const style = statusStyle[room.status];
                  return (
                    <div key={room.number} className={`rounded-lg border border-line border-l-[3px] bg-white p-2.5 ${style.border}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-bold text-brand-900">{room.number}</span>
                        <span className="flex items-center gap-1 text-[10px] text-ink-300">
                          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                          {style.label}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10px] text-ink-300">{room.type}</p>
                      {room.guest ? (
                        <p className="mt-1 text-[11px] text-ink-600">
                          {room.guest} · out {room.departure}
                        </p>
                      ) : room.note ? (
                        <p className="mt-1 text-[11px] text-amber-700">{room.note}</p>
                      ) : (
                        <p className="mt-1 text-[11px] text-ink-300">Ready to sell</p>
                      )}
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Out of order and blocked" subtitle="Rooms unavailable to sell">
          <ul className="divide-y divide-line">
            <li className="flex items-center justify-between px-5 py-3.5">
              <div>
                <p className="text-[12px] font-semibold text-brand-900">206 · Deluxe King</p>
                <p className="mt-0.5 text-[11px] text-ink-600">AC compressor failure. Engineering ETA 16:00 today.</p>
              </div>
              <Pill tone="danger">OOO</Pill>
            </li>
            <li className="flex items-center justify-between px-5 py-3.5">
              <div>
                <p className="text-[12px] font-semibold text-brand-900">503–505 · Club floor</p>
                <p className="mt-0.5 text-[11px] text-ink-600">Held for the Kapoor wedding block, release 07 Dec.</p>
              </div>
              <Pill tone="warning">Blocked</Pill>
            </li>
          </ul>
        </Card>

        <Card title="Connectivity and locks" subtitle="Devices reporting in the last hour">
          <div className="grid gap-3 p-5 sm:grid-cols-2">
            {[
              { name: 'Door locks', value: '148 / 148', tone: 'success' as const, label: 'Online' },
              { name: 'Key card encoder', value: 'Desk 1', tone: 'success' as const, label: 'Ready' },
              { name: 'Minibar sensors', value: '146 / 148', tone: 'warning' as const, label: '2 offline' },
              { name: 'Energy management', value: '148 / 148', tone: 'success' as const, label: 'Online' },
            ].map((device) => (
              <div key={device.name} className="rounded-lg border border-line p-3">
                <p className="text-[11px] text-ink-300">{device.name}</p>
                <p className="mt-1 text-[13px] font-semibold text-brand-900">{device.value}</p>
                <div className="mt-1"><Pill tone={device.tone}>{device.label}</Pill></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
