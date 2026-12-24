import { render, screen } from '@testing-library/react';
import apps from '../../apps';
import en from '../../messages/en';
import vi from '../../messages/vi';
import Home from './page';
import AppPage, { generateStaticParams } from './apps/[slug]/page';

const cases = [
  { lang: 'en', prefix: '', about: 'About', open: 'Open' },
  { lang: 'vi', prefix: '/vi', about: 'Giới thiệu', open: 'Mở' },
];

test.each(cases)('home page ($lang) links to every app and its details page', async ({ lang, prefix, about }) => {
  render(await Home({ params: Promise.resolve({ lang }) }));
  apps.forEach(({ name, slug, url }) => {
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', url);
    expect(screen.getByRole('link', { name: `${about} ${name}` })).toHaveAttribute('href', `${prefix}/apps/${slug}`);
  });
});

test.each(cases)('every app has its own page ($lang)', async ({ lang, open }) => {
  const params = generateStaticParams();
  expect(new Set(params.map(({ slug }) => slug)).size).toBe(apps.length);

  for (const { slug, name, url, text } of apps) {
    const { unmount } = render(await AppPage({ params: Promise.resolve({ lang, slug }) }));
    expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument();
    expect(screen.getByText(text[lang].description)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `${open} ${name}` })).toHaveAttribute('href', url);
    unmount();
  }
});

test('both languages have the same texts', () => {
  const keys = (value, path = '') =>
    typeof value === 'object'
      ? Object.entries(value).flatMap(([key, child]) => keys(child, `${path}.${key}`))
      : [path];
  expect(keys(vi)).toEqual(keys(en));
});
