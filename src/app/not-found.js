import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="flex-1 bg-sky">
      <div className="gutter py-16">
        <h1 className="font-sign text-[34px] leading-[1.1] sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-lg">This page does not exist or has moved.</p>
        <Link href="/" className="btn-ink mt-6">See all apps</Link>
      </div>
    </main>
  );
}
