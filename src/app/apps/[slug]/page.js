import Link from 'next/link';
import apps from '../../../apps';
import Shop from '../../../components/Shop';

// Only the apps in src/apps.js have a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { name, description } = apps.find((app) => app.slug === slug);
  const url = `/apps/${slug}`;
  return {
    title: name,
    description,
    alternates: { canonical: url },
    openGraph: { title: name, description, url, siteName: 'UtilyHub', images: '/og.png' },
  };
}

export default async function AppPage({ params }) {
  const { slug } = await params;
  const app = apps.find((item) => item.slug === slug);
  const others = apps.filter((item) => item.slug !== slug);

  return (
    <main className="flex-1 overflow-x-clip">
      <div className="bg-sky">
        <div className="gutter grid items-end gap-8 pt-10 md:grid-cols-[1fr_minmax(0,440px)] md:gap-12">
          <div className="self-center md:pb-12">
            <p className="font-semibold">{app.tags.join(', ')}</p>
            <h1 className="mt-2 font-sign text-[38px] leading-[1.1] sm:text-5xl">{app.name}</h1>
            <p className="mt-4 max-w-lg text-lg">{app.description}</p>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-6 underline-offset-4 hover:underline"
              style={{ background: app.color, color: app.onColor }}
            >
              Open {app.name}
            </a>
          </div>
          <div className="mx-auto w-full max-w-[440px]" aria-hidden="true">
            <Shop app={app}>{app.name}</Shop>
          </div>
        </div>
      </div>
      <div className="h-[26px] border-b-[7px] border-[var(--kerb)] bg-[var(--pavement)]" />

      <div className="gutter grid gap-10 py-12 md:grid-cols-[1fr_minmax(0,440px)] md:gap-12">
        <section>
          <h2 className="font-sign text-2xl">What you get</h2>
          <ul className="mt-3 text-lg">
            {app.highlights.map((item) => (
              <li key={item} className="border-b border-line py-3">{item}</li>
            ))}
          </ul>
        </section>
        <nav aria-labelledby="others">
          <h2 id="others" className="font-sign text-2xl">Next door</h2>
          <ul className="mt-4 grid grid-cols-2 gap-5">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/apps/${item.slug}`} className="block">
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
