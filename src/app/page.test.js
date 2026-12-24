import { render, screen } from '@testing-library/react';
import apps from '../apps';
import Home from './page';
import AppPage, { generateStaticParams } from './apps/[slug]/page';

test('home page links to every app and its details page', () => {
  render(<Home />);
  apps.forEach(({ name, slug, url }) => {
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', url);
    expect(screen.getByRole('link', { name: `About ${name}` })).toHaveAttribute('href', `/apps/${slug}`);
  });
});

test('every app has its own page', async () => {
  const params = generateStaticParams();
  expect(new Set(params.map(({ slug }) => slug)).size).toBe(apps.length);

  for (const { slug, name, url } of apps) {
    const { unmount } = render(await AppPage({ params: Promise.resolve({ slug }) }));
    expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `Open ${name}` })).toHaveAttribute('href', url);
    unmount();
  }
});
