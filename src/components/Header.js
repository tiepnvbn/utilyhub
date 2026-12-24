'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localePath, splitPath } from '../i18n';
import LanguageSwitch from './LanguageSwitch';
import Logo from './Logo';

const linkClass =
  'flex min-h-[44px] items-center rounded-lg px-3 font-semibold underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-[3px]';

export default function Header({ lang, t, apps, addAppUrl }) {
  const [open, setOpen] = useState(false);
  const { path: here } = splitPath(usePathname());
  const current = (path) => (here === path ? 'page' : undefined);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-30 bg-sky"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <div className="gutter flex h-[68px] items-center justify-between">
        <Link href={localePath(lang, '/')} aria-label={t.home} onClick={close}>
          <Logo />
        </Link>
        <LanguageSwitch
          lang={lang}
          label={t.language}
          className="ml-auto mr-2 max-[339px]:hidden md:order-last md:ml-3 md:mr-0"
        />
        <nav aria-label={t.main} className="ml-auto hidden items-center md:flex lg:gap-2">
          <Link className={linkClass} href={`${localePath(lang, '/')}#apps`}>{t.apps}</Link>
          <Link
            className={linkClass}
            href={localePath(lang, '/password-generator')}
            aria-current={current('/password-generator')}
          >
            {t.password}
          </Link>
          <a className="btn-ink ml-2" href={addAppUrl}>{t.addApp}</a>
        </nav>
        <button
          type="button"
          className="btn-line px-4 md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? t.close : t.menu}
        </button>
      </div>

      <nav
        id="menu"
        aria-label={t.menu}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto border-b-4 border-ink bg-paper md:hidden"
      >
        <div className="gutter py-4">
          <ul>
            {apps.map(({ slug, name, color }) => (
              <li key={slug} className="border-b border-line">
                <Link
                  href={localePath(lang, `/apps/${slug}`)}
                  aria-current={current(`/apps/${slug}`)}
                  onClick={close}
                  className="flex min-h-[52px] items-center gap-3 text-lg font-semibold"
                >
                  <span className="h-5 w-5 rounded" style={{ background: color }} />
                  {name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={localePath(lang, '/password-generator')}
                aria-current={current('/password-generator')}
                onClick={close}
                className="flex min-h-[52px] items-center gap-3 text-lg font-semibold"
              >
                <span className="h-5 w-5 rounded bg-accent" />
                {t.password}
              </Link>
            </li>
          </ul>
          <LanguageSwitch full lang={lang} label={t.language} className="mt-2 gap-4" />
          <a className="btn-ink mt-3 w-full" href={addAppUrl}>{t.addApp}</a>
        </div>
      </nav>
    </header>
  );
}
