import { Suspense } from 'react';
import ProvidersList, { ProvidersFallback } from './ProvidersList';

export default function ProvidersPage() {
  return (
    <Suspense fallback={<ProvidersFallback />}>
      <ProvidersList />
    </Suspense>
  );
}
