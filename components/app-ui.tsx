import type { ReactNode } from 'react';

export function PageHeader({
  title,
  description,
  actions,
  badge,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-brand-900 md:text-[28px]">{title}</h1>
          {badge}
        </div>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({
  title,
  subtitle,
  action,
  children,
  className = '',
  bodyClassName = '',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={`overflow-hidden rounded-xl border border-line bg-white ${className}`}>
      {(title || action) && (
        <div className="flex flex-col gap-2 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {title && <h2 className="text-sm font-bold text-brand-900">{title}</h2>}
            {subtitle && <p className="mt-0.5 text-xs text-ink-600">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function Kpi({
  label,
  value,
  delta,
  note,
  accent,
}: {
  label: string;
  value: string;
  delta?: string;
  note?: string;
  accent?: 'positive' | 'negative' | 'neutral';
}) {
  const tone =
    accent === 'negative' ? 'text-rose-600' : accent === 'neutral' ? 'text-ink-600' : 'text-emerald-600';

  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-300">{label}</p>
      <p className="mt-2 text-[22px] font-extrabold leading-none tracking-tight text-brand-900">{value}</p>
      {(delta || note) && (
        <p className="mt-2 flex flex-wrap items-baseline gap-1.5 text-[11px]">
          {delta && <span className={`font-semibold ${tone}`}>{delta}</span>}
          {note && <span className="text-ink-300">{note}</span>}
        </p>
      )}
    </div>
  );
}

const pillTones = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  warning: 'border-amber-200 bg-amber-50 text-amber-700',
  danger: 'border-rose-200 bg-rose-50 text-rose-700',
  info: 'border-sky-200 bg-sky-50 text-sky-700',
  brand: 'border-brand-600/20 bg-brand-600/5 text-brand-700',
  neutral: 'border-line bg-surface-50 text-ink-600',
  accent: 'border-teal-200 bg-teal-50 text-teal-700',
} as const;

export type PillTone = keyof typeof pillTones;

export function Pill({ children, tone = 'neutral' }: { children: ReactNode; tone?: PillTone }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${pillTones[tone]}`}
    >
      {children}
    </span>
  );
}

export function statusTone(status: string): PillTone {
  const value = status.toLowerCase();
  if (/(settled|paid|done|inspected|in sync|confirmed|active|delivered|on duty)/.test(value)) return 'success';
  if (/(overdue|error|out of order|cancelled|urgent|closed)/.test(value)) return 'danger';
  if (/(pending|hold|tentative|lagging|proposal|awaiting|starting|warning|draft)/.test(value)) return 'warning';
  if (/(in progress|in kitchen|open|sent|arriving|group|city ledger)/.test(value)) return 'info';
  return 'neutral';
}

export function Progress({ value, tone = 'accent' }: { value: number; tone?: 'accent' | 'brand' | 'warning' }) {
  const color = tone === 'warning' ? 'bg-amber-500' : tone === 'brand' ? 'bg-brand-600' : 'bg-accent-500';
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-50 ring-1 ring-inset ring-line">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function Bars({
  data,
  height = 160,
  format = (value: number) => String(value),
}: {
  data: { label: string; value: number; highlight?: boolean }[];
  height?: number;
  format?: (value: number) => string;
}) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((item) => (
        <div key={item.label} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-[10px] font-semibold text-ink-600 opacity-0 transition group-hover:opacity-100">
            {format(item.value)}
          </span>
          <div
            className={`w-full rounded-t-md transition ${item.highlight ? 'bg-accent-500' : 'bg-brand-600/25 group-hover:bg-brand-600/45'}`}
            style={{ height: `${Math.max(4, (item.value / max) * 100)}%` }}
          />
          <span className="text-[10px] text-ink-300">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({
  segments,
  centerLabel,
  centerValue,
  size = 148,
}: {
  segments: { name: string; value: number; color: string }[];
  centerLabel?: string;
  centerValue?: string;
  size?: number;
}) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0) || 1;
  let cursor = 0;
  const stops = segments.map((segment) => {
    const start = (cursor / total) * 100;
    cursor += segment.value;
    const end = (cursor / total) * 100;
    return `${segment.color} ${start}% ${end}%`;
  });

  return (
    <div className="flex flex-wrap items-center gap-5">
      <div
        className="relative shrink-0 rounded-full"
        style={{ width: size, height: size, background: `conic-gradient(${stops.join(', ')})` }}
        role="img"
        aria-label={segments.map((segment) => `${segment.name} ${segment.value}%`).join(', ')}
      >
        <div className="absolute inset-[16px] flex flex-col items-center justify-center rounded-full bg-white text-center">
          {centerValue && <span className="text-xl font-extrabold tracking-tight text-brand-900">{centerValue}</span>}
          {centerLabel && <span className="mt-0.5 text-[10px] uppercase tracking-wide text-ink-300">{centerLabel}</span>}
        </div>
      </div>
      <ul className="space-y-2">
        {segments.map((segment) => (
          <li key={segment.name} className="flex items-center gap-2 text-xs text-ink-600">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: segment.color }} />
            <span className="font-medium text-ink-900">{segment.name}</span>
            <span className="text-ink-300">{segment.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Legend({ items }: { items: { label: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-ink-600">
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-sm" style={{ background: item.color }} />
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function Tabs({ items, active = 0 }: { items: string[]; active?: number }) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-line">
      {items.map((item, index) => (
        <span
          key={item}
          className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-semibold ${
            index === active ? 'border-accent-500 text-brand-900' : 'border-transparent text-ink-300'
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function EmptyNote({ children }: { children: ReactNode }) {
  return <p className="px-5 py-8 text-center text-xs text-ink-300">{children}</p>;
}

export function money(value: number) {
  return `₹ ${value.toLocaleString('en-IN')}`;
}

export function compactMoney(value: number) {
  if (value >= 10000000) return `₹ ${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹ ${(value / 100000).toFixed(2)} L`;
  if (value >= 1000) return `₹ ${(value / 1000).toFixed(1)}k`;
  return `₹ ${value}`;
}
