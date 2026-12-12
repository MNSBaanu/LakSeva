import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata('/privacy', 'Privacy Policy', 'How ලක් Seva collects, uses and protects your information.');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
