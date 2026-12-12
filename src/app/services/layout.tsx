import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata('/services', 'Browse Services', 'Browse service categories on ලක් Seva — electricians, tutors, beauty, catering, photography and more across Sri Lanka.');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
