'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage, Language } from '@/context/LanguageContext';
import { translations } from '@/translations';

const langLabels: Record<Language, string> = {
  en: 'EN',
  si: 'සිං',
  ta: 'தமி',
};

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const navLinks = [
    { label: t.home, href: '/' },
    { label: t.services, href: '/services' },
    { label: t.providers, href: '/providers' },
    { label: t.about, href: '/about' },
    { label: t.contact, href: '/contact' },
  ];

  const langSwitcher = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, backgroundColor: '#EBEBEB', borderRadius: 8, padding: '3px 4px' }}>
      {(['en', 'si', 'ta'] as Language[]).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          style={{
            padding: '4px 10px',
            borderRadius: 6,
            border: 'none',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.15s',
            backgroundColor: language === lang ? '#C0183F' : 'transparent',
            color: language === lang ? '#fff' : '#5a5a5a',
          }}
        >
          {langLabels[lang]}
        </button>
      ))}
    </div>
  );

  return (
    <nav style={{ backgroundColor: '#F5F5F5', borderBottom: '1px solid #DCDCDC' }} className="sticky top-0 z-50">
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, height: 64 }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', fontSize: 24, fontWeight: 800, whiteSpace: 'nowrap' }}>
          <span style={{ color: '#C0183F' }}>ලක්</span>
          <span style={{ color: '#1E5C4B' }}> Seva</span>
        </Link>

        {/* Nav links (desktop) */}
        <div className="hidden lg:flex" style={{ gap: 32, fontSize: 14, fontWeight: 500 }}>
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} style={{ color: '#03110D', textDecoration: 'none' }}>
              {item.label}
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {langSwitcher}

          {/* Auth (desktop) */}
          <div className="hidden lg:flex" style={{ alignItems: 'center', gap: 16 }}>
            <Link href="/login" style={{ color: '#03110D', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
              {t.login}
            </Link>
            <Link
              href="/register"
              style={{ backgroundColor: '#C0183F', color: '#fff', padding: '8px 20px', borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              {t.getStarted}
            </Link>
          </div>

          {/* Menu toggle (mobile) */}
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #DCDCDC', borderRadius: 8, backgroundColor: '#fff', cursor: 'pointer' }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" stroke="#03110D" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M4 4l12 12M16 4L4 16" />
              ) : (
                <path d="M3 5h14M3 10h14M3 15h14" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div id="mobile-menu" className="lg:hidden" style={{ borderTop: '1px solid #DCDCDC', padding: '8px 24px 20px', backgroundColor: '#F5F5F5' }}>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ display: 'block', padding: '12px 0', color: '#03110D', textDecoration: 'none', fontSize: 15, fontWeight: 500, borderBottom: '1px solid #E6E6E6' }}
            >
              {item.label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <Link href="/login" style={{ flex: 1, textAlign: 'center', padding: '10px 0', border: '1px solid #D0D0D0', borderRadius: 8, color: '#03110D', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
              {t.login}
            </Link>
            <Link href="/register" style={{ flex: 1, textAlign: 'center', padding: '10px 0', borderRadius: 8, backgroundColor: '#C0183F', color: '#fff', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
              {t.getStarted}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
