import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata('/providers', 'Find Providers', 'Search trusted local service providers across Sri Lanka by service, category and location.');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
