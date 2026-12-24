import Link from 'next/link';
import PasswordGenerator from '../../components/PasswordGenerator';
import Shop, { EmptyPlot } from '../../components/Shop';
import { alternates, getApps, getMessages, localePath } from '../../i18n';
import { addAppUrl } from '../../site';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { alternates: alternates(lang, '/') };
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getMessages(lang);

  return (
    <main className="overflow-x-clip">
      <div className="bg-sky">
        <div className="gutter pb-6 pt-8 sm:pt-12">
          <h1 className="text-balance font-sign text-[34px] leading-[1.15] sm:text-5xl">
            {t.home.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg">{t.home.intro}</p>
        </div>
      </div>

      <ul id="apps" className="street gutter grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {getApps(lang).map((app) => (
          <li key={app.slug} className="flex flex-col">
            <div className="shopfront">
              <Shop app={app}>
                <h2>{app.name}</h2>
              </Shop>
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={app.name}
                className="absolute inset-0"
              />
            </div>
            <div className="flex flex-1 flex-col pb-10 pt-5">
              <p className="text-sm font-semibold text-soft">{app.tags.join(', ')}</p>
              <p className="mt-1">{app.description}</p>
              <Link
                href={localePath(lang, `/apps/${app.slug}`)}
                aria-label={t.home.about(app.name)}
                className="mt-auto inline-flex min-h-[44px] items-center self-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {t.home.details}
              </Link>
            </div>
          </li>
        ))}
        <li className="flex flex-col">
          <div className="shopfront">
            <EmptyPlot>
              <h2 className="text-balance px-2">{t.home.plotSign}</h2>
            </EmptyPlot>
          </div>
          <div className="flex flex-1 flex-col pb-10 pt-5">
            <p>{t.home.plotText}</p>
            <a
              href={addAppUrl(t.addAppSubject)}
              className="mt-auto inline-flex min-h-[44px] items-center self-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-accent"
            >
              {t.nav.addApp}
            </a>
          </div>
        </li>
      </ul>

      <section className="bg-accent text-coal">
        <div className="gutter grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-sign text-3xl leading-tight sm:text-4xl">{t.home.passwordTitle}</h2>
            <p className="mt-3 max-w-md text-lg">
              {t.password.intro}
            </p>
          </div>
          <PasswordGenerator t={t.password.form} />
        </div>
      </section>
    </main>
  );
}
