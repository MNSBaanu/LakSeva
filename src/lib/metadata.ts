import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/site';

// Per-page metadata: title (combined with the root layout's template),
// description, canonical URL and Open Graph/Twitter previews.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: path },
    twitter: { title: `${title} | ${SITE_NAME}`, description },
  };
}
