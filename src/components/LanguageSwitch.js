'use client';

import { usePathname } from 'next/navigation';
import { LOCALES, localePath, splitPath } from '../i18n';

// Links to this page in each language. src/proxy.js handles ?lang=, remembers
// the choice and removes it from the address. These are plain links because a
// change of language reloads the whole page.
export default function LanguageSwitch({ lang, label, full = false, className = '' }) {
  const { path } = splitPath(usePathname());

  return (
    <nav aria-label={label} className={`flex ${className}`}>
      {Object.entries(LOCALES).map(([code, name]) => (
        <a
          key={code}
          href={`${localePath(code, path)}?lang=${code}`}
          lang={code}
          hrefLang={code}
          rel="nofollow"
          aria-label={name}
          aria-current={code === lang ? 'true' : undefined}
          className={`grid min-h-[44px] min-w-[44px] place-items-center rounded-lg px-2 font-semibold underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-[3px] ${
            full ? '' : 'max-md:aria-[current]:hidden'
          }`}
        >
          {full ? name : code.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
