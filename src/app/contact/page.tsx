'use client';

import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import FormShell, { Field, fieldStyle } from '@/components/FormShell';
import { useLanguage } from '@/context/LanguageContext';
import { getPageText } from '@/translations/pages';

type Status = 'idle' | 'error' | 'sending' | 'sent' | 'failed';

export default function ContactPage() {
  const { language } = useLanguage();
  const t = getPageText(language).contact;
  const [status, setStatus] = useState<Status>('idle');

  return (
    <main>
      <PageHeader title={t.title} subtext={t.subtext} />
      <FormShell
        submitLabel={status === 'sending' ? t.sending : t.send}
        submitDisabled={status === 'sending'}
        error={status === 'error' ? t.required : status === 'failed' ? t.failed : undefined}
        success={status === 'sent' ? t.thanks : undefined}
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const d = new FormData(form);
          const ok = ['name', 'email', 'message'].every((k) => String(d.get(k) ?? '').trim());
          if (!ok) {
            setStatus('error');
            return;
          }
          setStatus('sending');
          try {
            // Submitted to Netlify Forms via the static form in public/__forms.html.
            const res = await fetch('/__forms.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(d as unknown as Record<string, string>).toString(),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            form.reset();
            setStatus('sent');
          } catch {
            setStatus('failed');
          }
        }}
      >
        <input type="hidden" name="form-name" value="contact" />
        {/* Honeypot: hidden from people, filled in by bots. */}
        <p hidden>
          <label>
            Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <Field label={t.name}><input name="name" autoComplete="name" style={fieldStyle} /></Field>
        <Field label={t.email}><input name="email" type="email" autoComplete="email" style={fieldStyle} /></Field>
        <Field label={t.message}><textarea name="message" rows={5} style={{ ...fieldStyle, resize: 'vertical' }} /></Field>
      </FormShell>
    </main>
  );
}
