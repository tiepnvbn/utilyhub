import NotFoundMessage from '../../components/NotFoundMessage';
import { LOCALES, getMessages } from '../../i18n';

// This file gets no language from Next.js, so the browser picks from all texts.
export default function NotFound() {
  const texts = Object.fromEntries(
    Object.keys(LOCALES).map((lang) => [lang, getMessages(lang).notFound]),
  );
  return <NotFoundMessage texts={texts} />;
}
