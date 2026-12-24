import Link from 'next/link';
import apps from '../../../apps';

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
    openGraph: { title: name, description, url, siteName: 'UtilyHub' },
  };
}

export default async function AppPage({ params }) {
  const { slug } = await params;
  const app = apps.find((item) => item.slug === slug);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-left">
      <Link href="/" className="text-sm hover:underline">← All apps</Link>
      <article className="mt-4 rounded-xl border border-gray-200 bg-white p-6 text-gray-800 shadow-sm">
        <span className="text-5xl" aria-hidden="true">{app.icon}</span>
        <h1 className="mt-4 text-2xl font-bold">{app.name}</h1>
        <p className="mt-2 text-gray-600">{app.description}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
          {app.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-lg bg-sky-700 px-4 py-2 font-medium text-white hover:bg-sky-800"
        >
          Open {app.name}
        </a>
      </article>
    </main>
  );
}
