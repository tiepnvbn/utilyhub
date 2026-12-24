import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p>This page does not exist or has moved.</p>
      <Link href="/" className="mt-4 inline-block underline">See all apps</Link>
    </main>
  );
}
