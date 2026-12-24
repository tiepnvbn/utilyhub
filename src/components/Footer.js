import Link from 'next/link';
import apps from '../apps';
import { ADD_APP_URL, CONTACT_EMAIL } from '../site';
import Logo from './Logo';

const linkClass = 'inline-flex min-h-[44px] items-center underline-offset-4 hover:underline';

export default function Footer() {
  return (
    <footer className="bg-coal text-white">
      <div className="gutter grid gap-8 py-12 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4">
            Made with love by{' '}
            <a className="underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <nav aria-label="Apps">
          <h2 className="font-bold">Apps</h2>
          <ul className="mt-1">
            {apps.map(({ slug, name }) => (
              <li key={slug}>
                <Link className={linkClass} href={`/apps/${slug}`}>{name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More">
          <h2 className="font-bold">More</h2>
          <ul className="mt-1">
            <li><Link className={linkClass} href="/password-generator">Password generator</Link></li>
            <li><a className={linkClass} href={ADD_APP_URL}>Add your app</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
