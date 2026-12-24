import { Be_Vietnam_Pro, Dela_Gothic_One } from 'next/font/google';
import Footer from '../components/Footer';
import Header from '../components/Header';
import { SITE_URL } from '../site';
import './globals.css';

// Both fonts cover Vietnamese, for names such as "cờ tướng".
const sign = Dela_Gothic_One({
  weight: '400',
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sign',
});
const body = Be_Vietnam_Pro({
  weight: ['400', '600', '700'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-body',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'UtilyHub', template: '%s | UtilyHub' },
  description: 'A hub of free apps, games and small tools.',
  openGraph: { siteName: 'UtilyHub', images: '/og.png' },
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#8fd3ff' },
    { media: '(prefers-color-scheme: dark)', color: '#12304f' },
  ],
};

// Visitor counter from whos.amung.us. co.js reads the `_wau` queue, so it is added
// from here: React would move a separate async script above the queue.
const counterScript = `
var _wau = _wau || []; _wau.push(["colored", "sd23m72cgz", "vph", "dd7e6b000000"]);
(function (queue) {
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://waust.at/co.js";
  queue.parentNode.insertBefore(script, queue.nextSibling);
})(document.currentScript);
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sign.variable} ${body.variable}`}>
      <head>
        <script id="_wauvph" dangerouslySetInnerHTML={{ __html: counterScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
