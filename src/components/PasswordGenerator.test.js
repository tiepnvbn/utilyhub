import { fireEvent, render, screen } from '@testing-library/react';
import PasswordGenerator from './PasswordGenerator';

test('generates a password of the chosen length and characters', () => {
  const { container } = render(<PasswordGenerator />);
  fireEvent.change(container.querySelector('#length'), { target: { value: '12' } });
  fireEvent.click(container.querySelector('#numbers'));
  fireEvent.click(screen.getByRole('button', { name: 'Generate Password' }));
  expect(container.querySelector('#result').textContent).toMatch(/^\d{12}$/);
});
