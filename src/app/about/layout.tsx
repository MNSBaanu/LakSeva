import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata('/about', 'About Us', 'ලක් Seva connects people across Sri Lanka with trusted local service providers in their community.');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
