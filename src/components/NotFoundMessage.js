'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { localePath } from '../i18n';

export default function NotFoundMessage({ texts }) {
  const { lang } = useParams();
  const t = texts[lang];

  return (
    <main className="flex-1 bg-sky">
      <title>{`${t.title} | UtilyHub`}</title>
      <div className="gutter py-16">
        <h1 className="font-sign text-[34px] leading-[1.15] sm:text-5xl">{t.title}</h1>
        <p className="mt-4 text-lg">{t.text}</p>
        <Link href={localePath(lang, '/')} className="btn-ink mt-6">{t.link}</Link>
      </div>
    </main>
  );
}
