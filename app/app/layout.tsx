import type { Metadata } from 'next';
import { AppShell } from '@/components/app-shell';

export const metadata: Metadata = {
  title: {
    default: 'Operations demo',
    template: '%s · Operations demo',
  },
  description:
    'A working walkthrough of the hotel operating platform: front desk, rooms, housekeeping, revenue, outlets, finance and owner reporting.',
  robots: { index: false, follow: false },
};

export default function OperationsLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
