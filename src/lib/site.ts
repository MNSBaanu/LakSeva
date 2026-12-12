// Public URL of the site, used for canonical links, Open Graph and the sitemap.
// Set NEXT_PUBLIC_SITE_URL in Netlify if the site moves to a custom domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://lakseva.netlify.app').replace(/\/$/, '');
export const SITE_NAME = 'ලක් Seva';

export const routes = ['/', '/services', '/providers', '/about', '/contact', '/login', '/register', '/privacy'] as const;
