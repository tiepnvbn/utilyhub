import PasswordGenerator from '../../components/PasswordGenerator';

export const metadata = {
  title: 'Password Generator',
  description: 'Generate a random password with the length and characters you choose.',
  alternates: { canonical: '/password-generator' },
};

export default function PasswordGeneratorPage() {
  return <PasswordGenerator />;
}
