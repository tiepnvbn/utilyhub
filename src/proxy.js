import { NextResponse } from 'next/server';
import { COUNTRY_LOCALES, DEFAULT_LOCALE, isLocale, localePath, splitPath } from './i18n';

const COOKIE = 'lang';
const ONE_YEAR = 60 * 60 * 24 * 365;

// Picks the language. A visitor's own choice comes first, then the country
// Vercel reads from their IP address. Without either, the site is in English.
export function proxy(request) {
  const { lang, path } = splitPath(request.nextUrl.pathname);

  const redirect = (to) => {
    const url = request.nextUrl.clone();
    url.pathname = localePath(to, path);
    url.searchParams.delete('lang');
    const response = NextResponse.redirect(url);
    // The answer depends on the visitor, so nobody else may get a copy of it.
    response.headers.set('Cache-Control', 'private, no-store');
    return response;
  };

  // The language switch links to ?lang=xx.
  const chosen = request.nextUrl.searchParams.get('lang');
  if (isLocale(chosen)) {
    const response = redirect(chosen);
    response.cookies.set(COOKIE, chosen, { path: '/', maxAge: ONE_YEAR, sameSite: 'lax' });
    return response;
  }

  // English pages are built under /en but shown without it.
  if (lang === DEFAULT_LOCALE) return redirect(DEFAULT_LOCALE);
  if (lang) return NextResponse.next();

  const saved = request.cookies.get(COOKIE)?.value;
  const country = request.headers.get('x-vercel-ip-country');
  const preferred = isLocale(saved) ? saved : COUNTRY_LOCALES[country] ?? DEFAULT_LOCALE;
  if (preferred !== DEFAULT_LOCALE) return redirect(preferred);

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${path === '/' ? '' : path}`;
  return NextResponse.rewrite(url);
}

// Everything except Next.js files and files with an extension.
export const config = { matcher: ['/((?!_next/|.*\\..*).*)'] };
