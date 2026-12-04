import { LOCALES, type Locale } from '@/lib/seo';

const names: Record<Locale, string> = { es: 'Español', en: 'English', zh: '中文' };

export default function PageLanguageLinks({ locale, paths }: { locale: Locale; paths: Record<Locale, string> }) {
  return (
    <div className="mb-6 flex flex-wrap gap-4 text-sm" style={{ color: 'var(--accent)' }}>
      {LOCALES.map((language) => (
        <a
          key={language}
          href={`/${language}/${paths[language]}`}
          hrefLang={language}
          lang={language}
          aria-current={language === locale ? 'page' : undefined}
          className={language === locale ? 'font-semibold' : 'underline underline-offset-4'}
        >
          {names[language]}
        </a>
      ))}
    </div>
  );
}
