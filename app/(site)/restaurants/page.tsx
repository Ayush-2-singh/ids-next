import type { Metadata } from 'next';
import { SolutionPage } from '@/components/solution-page';
import { solutions } from '@/lib/content';

const solution = solutions[1];

export const metadata: Metadata = {
  title: 'Restaurant POS and kitchen software',
  description:
    'Point of sale, kitchen display, table booking and recipe costing for hotel restaurants, bars and standalone outlets.',
};

export default function RestaurantsPage() {
  return <SolutionPage solution={solution} />;
}
