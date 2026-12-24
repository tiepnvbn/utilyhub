import apps from '../apps';
import { LOCALES, alternates, localePath } from '../i18n';
import { SITE_URL } from '../site';

const absolute = (path) => `${SITE_URL}${path}`;

export default function sitemap() {
  const paths = ['/', '/password-generator', ...apps.map(({ slug }) => `/apps/${slug}`)];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(alternates('en', path).languages).map(([lang, url]) => [lang, absolute(url)]),
    );
    return Object.keys(LOCALES).map((lang) => ({
      url: absolute(localePath(lang, path)),
      alternates: { languages },
    }));
  });
}
