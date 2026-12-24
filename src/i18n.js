import apps from './apps';
import en from './messages/en';
import vi from './messages/vi';

// To add a language: add its texts in src/messages, list it here, and add its
// countries to COUNTRY_LOCALES. English has no prefix in addresses, the others
// do: /apps/x and /vi/apps/x.
export const DEFAULT_LOCALE = 'en';
export const LOCALES = { en: 'English', vi: 'Tiếng Việt' };
export const COUNTRY_LOCALES = { VN: 'vi' };

const messages = { en, vi };

export const isLocale = (value) => Object.hasOwn(LOCALES, value);

export const getMessages = (lang) => messages[lang] ?? messages[DEFAULT_LOCALE];

// The apps with their texts in one language, or in English where one is missing.
export const getApps = (lang) =>
  apps.map(({ text, ...app }) => ({ ...app, ...text[DEFAULT_LOCALE], ...text[lang] }));

export function localePath(lang, path) {
  if (lang === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

// Splits an address into its language, if it names one, and the rest.
export function splitPath(pathname) {
  const [, first, ...rest] = pathname.split('/');
  return isLocale(first)
    ? { lang: first, path: `/${rest.join('/')}` }
    : { lang: null, path: pathname };
}

const languagePaths = (path) =>
  Object.fromEntries(Object.keys(LOCALES).map((lang) => [lang, localePath(lang, path)]));

// Tells search engines which addresses are the same page in other languages.
export const alternates = (lang, path) => ({
  canonical: localePath(lang, path),
  languages: { ...languagePaths(path), 'x-default': path },
});
