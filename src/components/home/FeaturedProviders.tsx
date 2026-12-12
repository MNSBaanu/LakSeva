'use client';

import Link from 'next/link';
import { featuredProviders as providers } from '@/data/providers';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/translations';


export default function FeaturedProviders() {
  const { language } = useLanguage();
  const t = translations[language].featuredProviders;
  const enItems = translations.en.categories.items;
  const items = translations[language].categories.items;
  const serviceLabel = (service: string) => {
    const i = enItems.findIndex((c) => c.label === service);
    return i >= 0 ? items[i].label : service;
  };

  return (
    <section style={{ backgroundColor: '#EFEFEF', padding: '72px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#03110D', margin: 0 }}>{t.heading}</h2>
          <p style={{ marginTop: 8, fontSize: 15, color: '#5a5a5a' }}>{t.subtext}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 20 }}>
          {providers.map((p) => (
            <div
              key={p.name.en}
              style={{
                backgroundColor: '#fff',
                borderRadius: 14,
                padding: '24px 20px',
                border: '1px solid #E0E0E0',
              }}
            >
              <div style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                backgroundColor: '#1E5C4B',
                color: '#fff',
                fontWeight: 700,
                fontSize: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {p.name[language].charAt(0)}
              </div>
              <h3 style={{ marginTop: 14, fontWeight: 700, fontSize: 16, color: '#03110D' }}>{p.name[language]}</h3>
              <p style={{ fontSize: 13, color: '#5a5a5a', marginTop: 2 }}>{serviceLabel(p.service)}</p>
              <p style={{ fontSize: 13, color: '#5a5a5a', marginTop: 2 }}>{p.location[language]}</p>
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
                <span style={{ color: '#A38560', fontWeight: 700 }}>★</span>
                <span style={{ fontWeight: 700, color: '#03110D' }}>{p.rating}</span>
                <span style={{ fontSize: 12, color: '#5a5a5a' }}>({p.reviews} {t.reviews})</span>
              </div>
              <Link
                href={`/providers?q=${encodeURIComponent(p.name.en)}`}
                style={{
                display: 'block',
                textAlign: 'center',
                textDecoration: 'none',
                marginTop: 16,
                width: '100%',
                padding: '10px 0',
                borderRadius: 8,
                backgroundColor: '#C0183F',
                color: '#fff',
                border: 'none',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}>
                {t.viewProfile}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
