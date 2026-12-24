import { render, screen } from '@testing-library/react';
import App from './App';
import apps from './apps';

test('home page links to every app', () => {
  render(<App />);
  apps.forEach(({ name, url }) => {
    const link = screen.getByRole('heading', { name }).closest('a');
    expect(link).toHaveAttribute('href', url);
  });
});
