import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata('/contact', 'Contact Us', 'Questions or feedback about ලක් Seva? Get in touch with our team.');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
