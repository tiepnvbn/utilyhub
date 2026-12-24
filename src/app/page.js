import Link from 'next/link';
import apps from '../apps';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="mx-auto max-w-xl text-center">
        Welcome to UtilyHub! Explore our tools to enhance productivity.
      </p>
      <h1 className="mb-4 mt-10 text-left text-2xl font-bold">Apps</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <li
            key={app.slug}
            className="relative flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 text-left text-gray-800 shadow-sm transition hover:border-sky-500 hover:shadow-md"
          >
            <span className="text-3xl" aria-hidden="true">{app.icon}</span>
            <h2 className="mb-0 mt-3 text-left text-lg font-semibold">
              {/* The ::after layer makes the whole card open the app. */}
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:rounded-xl"
              >
                {app.name}
              </a>
            </h2>
            <p className="mt-1 flex-1 text-sm text-gray-600">{app.description}</p>
            <span className="mt-4 flex flex-wrap items-center gap-2">
              {app.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
                  {tag}
                </span>
              ))}
              <Link
                href={`/apps/${app.slug}`}
                aria-label={`About ${app.name}`}
                className="relative z-10 ml-auto text-sm font-medium text-sky-700 hover:underline"
              >
                Details
              </Link>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
