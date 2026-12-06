import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://idsnext-rebuild.vercel.app'),
  title: {
    default: 'Cloud hospitality platform for hotels, restaurants and resorts',
    template: '%s · IDS Next',
  },
  description:
    'Front office, point of sale, banquets, spa and finance in one cloud platform for single properties and multi-property groups.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'IDS Next',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
