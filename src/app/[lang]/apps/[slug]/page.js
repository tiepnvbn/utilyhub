import Link from 'next/link';
import { notFound } from 'next/navigation';
import apps from '../../../../apps';
import Shop from '../../../../components/Shop';
import { alternates, getApps, getMessages, localePath } from '../../../../i18n';

// Unknown slugs reach the page too, so that they get the hub's own 404.
export const dynamicParams = true;

export function generateStaticParams() {
  return apps.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const app = getApps(lang).find((item) => item.slug === slug);
  if (!app) notFound();
  const { name, description } = app;
  const path = `/apps/${slug}`;
  return {
    title: name,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      title: name,
      description,
      url: localePath(lang, path),
      siteName: 'UtilyHub',
      locale: lang,
      images: `/og-${lang}.png`,
    },
  };
}

export default async function AppPage({ params }) {
  const { lang, slug } = await params;
  const t = getMessages(lang);
  const localApps = getApps(lang);
  const app = localApps.find((item) => item.slug === slug);
  if (!app) notFound();
  const others = localApps.filter((item) => item.slug !== slug);

  return (
    <main className="flex-1 overflow-x-clip">
      <div className="bg-sky">
        <div className="gutter grid items-end gap-8 pt-10 md:grid-cols-2 lg:grid-cols-[1fr_minmax(0,440px)] md:gap-12">
          <div className="self-center md:pb-12">
            <p className="font-semibold">{app.tags.join(', ')}</p>
            <h1 className="mt-2 font-sign text-[38px] leading-[1.15] sm:text-5xl">{app.name}</h1>
            <p className="mt-4 max-w-lg text-lg">{app.description}</p>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-6 underline-offset-4 hover:underline"
              style={{ background: app.color, color: app.onColor }}
            >
              {t.app.open(app.name)}
            </a>
          </div>
          <div className="mx-auto w-full max-w-[440px]" aria-hidden="true">
            <Shop app={app}>{app.name}</Shop>
          </div>
        </div>
      </div>
      <div className="h-[26px] border-b-[7px] border-[var(--kerb)] bg-[var(--pavement)]" />

      <div className="gutter grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1fr_minmax(0,440px)] md:gap-12">
        <section>
          <h2 className="font-sign text-2xl">{t.app.highlights}</h2>
          <ul className="mt-3 text-lg">
            {app.highlights.map((item) => (
              <li key={item} className="border-b border-line py-3">{item}</li>
            ))}
          </ul>
        </section>
        <nav aria-labelledby="others">
          <h2 id="others" className="font-sign text-2xl">{t.app.others}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-5">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={localePath(lang, `/apps/${item.slug}`)} className="block">
                  <Shop app={item}>{item.name}</Shop>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
