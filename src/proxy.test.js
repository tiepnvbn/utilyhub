/** @jest-environment node */
import { NextRequest } from 'next/server';
import { proxy } from './proxy';

function visit(path, { country, cookie } = {}) {
  const headers = {};
  if (country) headers['x-vercel-ip-country'] = country;
  if (cookie) headers.cookie = `lang=${cookie}`;
  const response = proxy(new NextRequest(`https://hub.test${path}`, { headers }));
  const local = (name) => response.headers.get(name)?.replace('https://hub.test', '');
  return {
    redirect: local('location'),
    rewrite: local('x-middleware-rewrite'),
    cookie: response.cookies.get('lang')?.value,
  };
}

test('visitors from Vietnam get Vietnamese', () => {
  expect(visit('/', { country: 'VN' }).redirect).toBe('/vi');
  expect(visit('/apps/onlinecount?a=1', { country: 'VN' }).redirect).toBe('/vi/apps/onlinecount?a=1');
});

test('other or unknown countries get English at the same address', () => {
  expect(visit('/', { country: 'US' })).toMatchObject({ redirect: undefined, rewrite: '/en' });
  expect(visit('/apps/onlinecount')).toMatchObject({ redirect: undefined, rewrite: '/en/apps/onlinecount' });
});

test('the visitor’s own choice wins over the country', () => {
  expect(visit('/', { country: 'VN', cookie: 'en' }).rewrite).toBe('/en');
  expect(visit('/', { country: 'US', cookie: 'vi' }).redirect).toBe('/vi');
});

test('the language switch saves the choice and cleans the address', () => {
  expect(visit('/apps/onlinecount?lang=en', { country: 'VN' })).toMatchObject({
    redirect: '/apps/onlinecount',
    cookie: 'en',
  });
  expect(visit('/vi?lang=vi')).toMatchObject({ redirect: '/vi', cookie: 'vi' });
  expect(visit('/vi/password-generator?lang=en')).toMatchObject({ redirect: '/password-generator', cookie: 'en' });
});

test('an address that names a language keeps it', () => {
  expect(visit('/vi', { country: 'US', cookie: 'en' })).toMatchObject({ redirect: undefined, rewrite: undefined });
  expect(visit('/en/password-generator').redirect).toBe('/password-generator');
});
