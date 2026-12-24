import Link from 'next/link';
import apps from '../apps';
import { ADD_APP_URL } from '../site';
import PasswordGenerator from '../components/PasswordGenerator';
import Shop, { EmptyPlot } from '../components/Shop';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <div className="bg-sky">
        <div className="gutter pb-6 pt-8 sm:pt-12">
          <h1 className="text-balance font-sign text-[34px] leading-[1.1] sm:text-5xl">
            Free apps, games and small tools
          </h1>
          <p className="mt-4 max-w-xl text-lg">Pick a shop to open the app.</p>
        </div>
      </div>

      <ul id="apps" className="street gutter grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((app) => (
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
                href={`/apps/${app.slug}`}
                aria-label={`About ${app.name}`}
                className="mt-auto inline-flex min-h-[44px] items-center self-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-accent"
              >
                Details
              </Link>
            </div>
          </li>
        ))}
        <li className="flex flex-col">
          <div className="shopfront">
            <EmptyPlot>
              <h2>Your app here</h2>
            </EmptyPlot>
          </div>
          <div className="flex flex-1 flex-col pb-10 pt-5">
            <p>Made something useful or fun? Send a link and it can open here next.</p>
            <a
              href={ADD_APP_URL}
              className="mt-auto inline-flex min-h-[44px] items-center self-start font-semibold underline decoration-2 underline-offset-4 hover:decoration-accent"
            >
              Add your app
            </a>
          </div>
        </li>
      </ul>

      <section className="bg-accent text-coal">
        <div className="gutter grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-sign text-3xl leading-tight sm:text-4xl">Need a password?</h2>
            <p className="mt-3 max-w-md text-lg">
              Choose the length and characters. It is made in your browser and never sent anywhere.
            </p>
          </div>
          <PasswordGenerator />
        </div>
      </section>
    </main>
  );
}
