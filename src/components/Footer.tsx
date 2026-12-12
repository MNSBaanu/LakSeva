'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { translations } from '@/translations';

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer style={{ backgroundColor: '#EFEFEF', borderTop: '1px solid #DCDCDC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 24px' }}>
        <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr]" style={{ gap: 40 }}>
          <div>
            <span style={{ fontSize: 24, fontWeight: 800 }}>
              <span style={{ color: '#C0183F' }}>ලක්</span>
              <span style={{ color: '#1E5C4B' }}> Seva</span>
            </span>
            <p style={{ marginTop: 12, fontSize: 14, color: '#5a5a5a', maxWidth: 280, lineHeight: 1.75 }}>
              {t.tagline}
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: '#03110D', marginBottom: 16 }}>{t.platform}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {t.platformLinks.map(({ label, href }) => (
                <Link key={href} href={href} style={{ fontSize: 14, color: '#5a5a5a', textDecoration: 'none', padding: '6px 0' }}>{label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: '#03110D', marginBottom: 16 }}>{t.company}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {t.companyLinks.map(({ label, href }) => (
                <Link key={href} href={href} style={{ fontSize: 14, color: '#5a5a5a', textDecoration: 'none', padding: '6px 0' }}>{label}</Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #DCDCDC', textAlign: 'center', fontSize: 13, color: '#5a5a5a' }}>
          © {new Date().getFullYear()} ලක් Seva. {t.rights}
        </div>
      </div>
    </footer>
  );
}
