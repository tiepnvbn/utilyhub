import apps from '../apps';
import { SITE_URL } from '../site';

export default function sitemap() {
  const paths = ['/', '/password-generator', ...apps.map(({ slug }) => `/apps/${slug}`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
