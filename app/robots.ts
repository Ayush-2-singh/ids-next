import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/app', '/app/'],
    },
    sitemap: 'https://idsnext-rebuild.vercel.app/sitemap.xml',
  };
}
