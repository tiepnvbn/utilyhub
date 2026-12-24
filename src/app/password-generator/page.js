import PasswordGenerator from '../../components/PasswordGenerator';

export const metadata = {
  title: 'Password Generator',
  description: 'Generate a random password with the length and characters you choose.',
  alternates: { canonical: '/password-generator' },
};

export default function PasswordGeneratorPage() {
  return (
    <main className="flex-1 bg-accent text-coal">
      <div className="gutter grid items-start gap-8 py-12 sm:py-16 lg:grid-cols-2">
        <div>
          <h1 className="font-sign text-[34px] leading-[1.1] sm:text-5xl">Password generator</h1>
          <p className="mt-4 max-w-md text-lg">
            Choose the length and characters. It is made in your browser and never sent anywhere.
          </p>
          <p className="mt-4 max-w-md text-lg">
            Use a different password for every account, and keep them in a password manager.
          </p>
        </div>
        <PasswordGenerator />
      </div>
    </main>
  );
}
