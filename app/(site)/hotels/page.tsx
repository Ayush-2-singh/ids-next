import type { Metadata } from 'next';
import { SolutionPage } from '@/components/solution-page';
import { solutions } from '@/lib/content';

const solution = solutions[0];

export const metadata: Metadata = {
  title: 'Hotel PMS and front office software',
  description:
    'Reservations, front desk, housekeeping, rates, billing and back office for independent hotels, resorts and groups.',
};

export default function HotelsPage() {
  return <SolutionPage solution={solution} />;
}
