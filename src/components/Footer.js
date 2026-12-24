import Link from 'next/link';
import { getApps, getMessages, localePath } from '../i18n';
import { CONTACT_EMAIL, addAppUrl } from '../site';
import Logo from './Logo';
import VisitorCount from './VisitorCount';

const linkClass = 'inline-flex min-h-[44px] items-center underline-offset-4 hover:underline';

export default function Footer({ lang }) {
  const t = getMessages(lang);

  return (
    <footer className="bg-coal text-white">
      <div className="gutter grid gap-8 py-12 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4">
            {t.footer.madeBy}{' '}
            <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
          <VisitorCount t={t.footer} />
        </div>
        <nav aria-label={t.nav.apps}>
          <h2 className="font-bold">{t.nav.apps}</h2>
          <ul className="mt-1">
            {getApps(lang).map(({ slug, name }) => (
              <li key={slug}>
                <Link className={linkClass} href={localePath(lang, `/apps/${slug}`)}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.nav.more}>
          <h2 className="font-bold">{t.nav.more}</h2>
          <ul className="mt-1">
            <li><Link className={linkClass} href={localePath(lang, '/password-generator')}>{t.nav.password}</Link></li>
            <li><a className={linkClass} href={addAppUrl(t.addAppSubject)}>{t.nav.addApp}</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
