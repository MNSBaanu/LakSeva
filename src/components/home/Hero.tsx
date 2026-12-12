'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/translations';

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const search = () => {
    const sp = new URLSearchParams();
    if (query.trim()) sp.set('q', query.trim());
    if (location.trim()) sp.set('location', location.trim());
    const qs = sp.toString();
    router.push(qs ? `/providers?${qs}` : '/providers');
  };

  return (
    <section style={{ backgroundColor: '#F5F5F5', padding: 'clamp(48px, 10vw, 88px) 24px' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <span style={{
          display: 'inline-block',
          backgroundColor: '#1E5C4B',
          color: '#fff',
          fontSize: 13,
          fontWeight: 600,
          padding: '6px 16px',
          borderRadius: 999,
          marginBottom: 24,
          letterSpacing: '0.03em',
        }}>
          {t.badge}
        </span>

        <h1 style={{ fontSize: 'clamp(36px, 9vw, 58px)', fontWeight: 800, color: '#03110D', lineHeight: 1.15, margin: 0 }}>
          {t.heading1}{' '}
          <span style={{ color: '#C0183F' }}>{t.heading2}</span>
        </h1>

        <p style={{ marginTop: 20, fontSize: 18, color: '#5a5a5a', lineHeight: 1.75, maxWidth: 600, margin: '20px auto 0' }}>
          {t.subtext}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
          style={{ marginTop: 36, display: 'flex', flexWrap: 'wrap', gap: 12, maxWidth: 680, margin: '36px auto 0' }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            style={{
              flex: '1 1 220px',
              minWidth: 0,
              padding: '14px 20px',
              borderRadius: 10,
              border: '1px solid #D0D0D0',
              backgroundColor: '#fff',
              fontSize: 14,
              color: '#03110D',
              outline: 'none',
            }}
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={t.locationPlaceholder}
            aria-label={t.locationPlaceholder}
            style={{
              flex: '1 1 140px',
              minWidth: 0,
              padding: '14px 20px',
              borderRadius: 10,
              border: '1px solid #D0D0D0',
              backgroundColor: '#fff',
              fontSize: 14,
              color: '#03110D',
              outline: 'none',
            }}
          />
          <button type="submit" style={{
            backgroundColor: '#C0183F',
            color: '#fff',
            padding: '14px 28px',
            borderRadius: 10,
            border: 'none',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flex: '1 0 auto',
          }}>
            {t.searchBtn}
          </button>
        </form>

        <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, fontSize: 13, color: '#5a5a5a' }}>
          <span>{t.popular}</span>
          {t.tags.map((tag, i) => (
            <Link
              key={tag}
              href={`/providers?q=${encodeURIComponent(translations.en.hero.tags[i])}`}
              style={{
                padding: '4px 14px',
                borderRadius: 999,
                border: '1px solid #A38560',
                color: '#03110D',
                cursor: 'pointer',
                textDecoration: 'none',
              }}
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
