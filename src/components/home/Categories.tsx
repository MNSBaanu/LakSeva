'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/translations';

export default function Categories() {
  const { language } = useLanguage();
  const t = translations[language].categories;

  return (
    <section style={{ backgroundColor: '#EFEFEF', padding: '72px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#03110D', margin: 0 }}>{t.heading}</h2>
          <p style={{ marginTop: 8, fontSize: 15, color: '#5a5a5a' }}>{t.subtext}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 20 }}>
          {t.items.map((cat, i) => (
            <Link
              key={cat.label}
              href={`/providers?category=${encodeURIComponent(translations.en.categories.items[i].label)}`}
              style={{
                backgroundColor: '#fff',
                borderRadius: 14,
                padding: '28px 24px',
                border: '1px solid #E0E0E0',
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'block',
              }}
            >
              <p style={{ fontWeight: 700, fontSize: 16, color: '#03110D' }}>{cat.label}</p>
              <p style={{ marginTop: 6, fontSize: 13, color: '#A38560' }}>{cat.count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
