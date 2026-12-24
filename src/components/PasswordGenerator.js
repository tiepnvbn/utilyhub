'use client';

import { useState, useSyncExternalStore } from 'react';

const TYPES = [
  { id: 'uppercase', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { id: 'lowercase', chars: 'abcdefghijklmnopqrstuvwxyz' },
  { id: 'numbers', chars: '0123456789' },
  { id: 'symbols', chars: '!@#$%^&*(){}[]=<>/,.' },
];
const DEFAULTS = { length: 16, types: TYPES.map(({ id }) => id) };

// A random whole number below `max`, without favouring the low ones.
function randomBelow(max) {
  const limit = 2 ** 32 - (2 ** 32 % max);
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer);
  while (buffer[0] >= limit);
  return buffer[0] % max;
}

const pick = (chars) => chars[randomBelow(chars.length)];

function generate({ length, types }) {
  const sets = TYPES.filter(({ id }) => types.includes(id)).map(({ chars }) => chars);
  const all = sets.join('');
  // One of each chosen type, then anything, then shuffled.
  const result = Array.from({ length }, (_, i) => pick(sets[i] ?? all));
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = randomBelow(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result.join('');
}

function Form({ t, initialPassword }) {
  const [options, setOptions] = useState(DEFAULTS);
  const [password, setPassword] = useState(initialPassword);
  const [status, setStatus] = useState('');

  const update = (next) => {
    setOptions(next);
    setPassword(generate(next));
    setStatus('');
  };

  const toggle = (id) => {
    const types = options.types.includes(id)
      ? options.types.filter((type) => type !== id)
      : [...options.types, id];
    update({ ...options, types });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setStatus(t.copied);
    } catch {
      setStatus(t.copyFailed);
    }
  };

  return (
    <div className="w-full rounded-xl bg-paper p-5 text-ink sm:p-7">
      <output
        id="result"
        aria-label={t.password}
        className="flex min-h-[88px] items-center break-all font-mono text-2xl font-semibold leading-snug"
      >
        {password}
      </output>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className="btn-ink" onClick={copy}>{t.copy}</button>
        <button type="button" className="btn-line whitespace-nowrap px-2" onClick={() => update(options)}>
          {t.renew}
        </button>
      </div>
      <p role="status" className="min-h-[32px] pt-2 text-sm font-semibold">{status}</p>

      <label htmlFor="length" className="flex justify-between font-semibold">
        {t.length} <span>{options.length}</span>
      </label>
      <input
        type="range"
        id="length"
        className="slider"
        min="4"
        max="40"
        value={options.length}
        onChange={(event) => update({ ...options, length: Number(event.target.value) })}
      />
      <fieldset className="mt-2 grid grid-cols-2 gap-x-4">
        <legend className="sr-only">{t.characters}</legend>
        {TYPES.map(({ id }) => {
          const checked = options.types.includes(id);
          return (
            <label key={id} htmlFor={id} className="flex min-h-[44px] cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                id={id}
                className="h-5 w-5 accent-[var(--accent)]"
                checked={checked}
                // At least one type has to stay on.
                disabled={checked && options.types.length === 1}
                onChange={() => toggle(id)}
              />
              {t[id]}
            </label>
          );
        })}
      </fieldset>
    </div>
  );
}

const subscribe = () => () => {};

// The first password is made in the browser. The page's HTML is the same for
// every visitor, so it must not contain one.
export default function PasswordGenerator({ t }) {
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  return (
    <Form key={String(inBrowser)} t={t} initialPassword={inBrowser ? generate(DEFAULTS) : ''} />
  );
}
