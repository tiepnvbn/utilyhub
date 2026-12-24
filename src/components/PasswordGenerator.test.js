import { fireEvent, render, screen } from '@testing-library/react';
import PasswordGenerator from './PasswordGenerator';

const result = () => screen.getByLabelText('Password').textContent;

test('starts with a password that uses every type of character', () => {
  render(<PasswordGenerator />);
  expect(result()).toHaveLength(16);
  [/[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z\d]/].forEach((type) => expect(result()).toMatch(type));
});

test('follows the chosen length and characters, and keeps one type on', () => {
  render(<PasswordGenerator />);
  fireEvent.change(screen.getByLabelText(/Length/), { target: { value: '12' } });
  ['Uppercase', 'Lowercase', 'Symbols'].forEach((name) => fireEvent.click(screen.getByLabelText(name)));
  expect(result()).toMatch(/^\d{12}$/);
  expect(screen.getByLabelText('Numbers')).toBeDisabled();

  const before = result();
  fireEvent.click(screen.getByRole('button', { name: 'New password' }));
  expect(result()).toMatch(/^\d{12}$/);
  expect(result()).not.toBe(before);
});
