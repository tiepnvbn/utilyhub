import PasswordGenerator from '../../../components/PasswordGenerator';
import { alternates, getMessages } from '../../../i18n';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { title, description } = getMessages(lang).password;
  return { title, description, alternates: alternates(lang, '/password-generator') };
}

export default async function PasswordGeneratorPage({ params }) {
  const { lang } = await params;
  const t = getMessages(lang).password;

  return (
    <main className="flex-1 bg-accent text-coal">
      <div className="gutter grid items-start gap-8 py-12 sm:py-16 lg:grid-cols-2">
        <div>
          <h1 className="font-sign text-[34px] leading-[1.15] sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-md text-lg">
            {t.intro}
          </p>
          <p className="mt-4 max-w-md text-lg">
            {t.advice}
          </p>
        </div>
        <PasswordGenerator t={t.form} />
      </div>
    </main>
  );
}
