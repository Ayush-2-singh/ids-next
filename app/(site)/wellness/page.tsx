import type { Metadata } from 'next';
import { SolutionPage } from '@/components/solution-page';
import { solutions } from '@/lib/content';

const solution = solutions[2];

export const metadata: Metadata = {
  title: 'Spa, club and membership software',
  description:
    'Spa scheduling, therapist rosters, packages, club memberships and member billing on one platform.',
};

export default function WellnessPage() {
  return <SolutionPage solution={solution} />;
}
