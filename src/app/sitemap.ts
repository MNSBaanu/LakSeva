import type { MetadataRoute } from 'next';
import { SITE_URL, routes } from '@/lib/site';

const hidden = new Set(['/login', '/register']);

export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter((r) => !hidden.has(r))
    .map((r) => ({
      url: `${SITE_URL}${r === '/' ? '' : r}`,
      changeFrequency: 'weekly',
      priority: r === '/' ? 1 : 0.7,
    }));
}
