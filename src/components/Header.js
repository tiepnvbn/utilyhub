'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import apps from '../apps';
import { ADD_APP_URL } from '../site';
import Logo from './Logo';

const linkClass =
  'flex min-h-[44px] items-center rounded-lg px-3 font-semibold underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-[3px]';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = (path) => (pathname === path ? 'page' : undefined);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-30 bg-sky"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <div className="gutter flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="UtilyHub home" onClick={close}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          <Link className={linkClass} href="/#apps">Apps</Link>
          <Link
            className={linkClass}
            href="/password-generator"
            aria-current={current('/password-generator')}
          >
            Password generator
          </Link>
          <a className="btn-ink ml-2" href={ADD_APP_URL}>Add your app</a>
        </nav>
        <button
          type="button"
          className="btn-line px-4 md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="menu"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto border-b-4 border-ink bg-paper md:hidden"
      >
        <div className="gutter py-4">
          <ul>
            {apps.map(({ slug, name, color }) => (
              <li key={slug} className="border-b border-line">
                <Link
                  href={`/apps/${slug}`}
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
                href="/password-generator"
                aria-current={current('/password-generator')}
                onClick={close}
                className="flex min-h-[52px] items-center gap-3 text-lg font-semibold"
              >
                <span className="h-5 w-5 rounded bg-accent" />
                Password generator
              </Link>
            </li>
          </ul>
          <a className="btn-ink mt-3 w-full" href={ADD_APP_URL}>Add your app</a>
        </div>
      </nav>
    </header>
  );
}
