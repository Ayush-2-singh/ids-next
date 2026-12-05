import {
  Differentiators,
  Hero,
  Insights,
  Integrations,
  Logos,
  Newsletter,
  Platform,
  Stats,
  Support,
  Testimonials,
} from '@/components/sections';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Platform />
      <Logos />
      <Differentiators />
      <Stats />
      <Support />
      <Integrations />
      <Testimonials />
      <Insights />
      <Newsletter />
    </>
  );
}
