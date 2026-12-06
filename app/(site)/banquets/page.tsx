import type { Metadata } from 'next';
import { SolutionPage } from '@/components/solution-page';
import { solutions } from '@/lib/content';

const solution = solutions[3];

export const metadata: Metadata = {
  title: 'Banquet and event management software',
  description:
    'Enquiry pipelines, venue availability, costed proposals, event orders and banquet billing for hotels and convention centres.',
};

export default function BanquetsPage() {
  return <SolutionPage solution={solution} />;
}
