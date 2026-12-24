import React from 'react';
import apps from '../../apps';

const Home = () => (
  <main className="mx-auto max-w-5xl px-4 py-10">
    <p className="mx-auto max-w-xl text-center">
      Welcome to UtilyHub! Explore our tools to enhance productivity.
    </p>
    <h1 className="mb-4 mt-10 text-left text-2xl font-bold">Apps</h1>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {apps.map((app) => (
        <li key={app.url}>
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 text-left text-gray-800 shadow-sm transition hover:border-sky-500 hover:shadow-md"
          >
            <span className="text-3xl" aria-hidden="true">{app.icon}</span>
            <h2 className="mb-0 mt-3 text-left text-lg font-semibold">{app.name}</h2>
            <p className="mt-1 flex-1 text-sm text-gray-600">{app.description}</p>
            <span className="mt-4 flex flex-wrap gap-2">
              {app.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
                  {tag}
                </span>
              ))}
            </span>
          </a>
        </li>
      ))}
    </ul>
  </main>
);

export default Home;
