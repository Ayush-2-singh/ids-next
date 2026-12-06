'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { appNavGroups } from '@/lib/app-nav';

export function AppNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Operations" className="space-y-6">
      {appNavGroups.map((group) => (
        <div key={group.title}>
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
            {group.title}
          </p>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => {
              const active =
                item.href === '/app' ? pathname === '/app' : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative flex items-center rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                      active
                        ? 'bg-white/10 text-white'
                        : 'text-white/60 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-accent-500"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
