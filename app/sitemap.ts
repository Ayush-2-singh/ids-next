import type { MetadataRoute } from 'next';
import { products, solutions, verticals } from '@/lib/content';

const base = 'https://idsnext-rebuild.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/platform',
    '/pricing',
    '/integrations',
    '/security',
    '/testimonials',
    '/insights',
    '/about',
    '/careers',
    '/partners',
    '/contact',
    '/support',
    '/book',
    '/privacy',
    '/terms',
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date('2026-12-06'),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.7,
    })),
    ...verticals.map((vertical) => ({
      url: `${base}/${vertical.slug}`,
      lastModified: new Date('2026-12-06'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...solutions.map((solution) => ({
      url: `${base}/${solution.slug}`,
      lastModified: new Date('2026-12-06'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${base}/products/${product.slug}`,
      lastModified: new Date('2026-12-06'),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
