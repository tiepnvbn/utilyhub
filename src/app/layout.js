import Link from 'next/link';
import { SITE_URL } from '../site';
import './globals.css';
import './layout.css';
import '../components/PasswordGenerator.css';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'UtilyHub', template: '%s | UtilyHub' },
  description: 'A hub of free apps, games and small tools.',
  icons: { icon: '/favicon.ico', apple: '/logo192.png' },
  manifest: '/manifest.json',
};

export const viewport = { themeColor: '#000000' };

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
    <html lang="en">
      <head>
        <script id="_wauvph" dangerouslySetInnerHTML={{ __html: counterScript }} />
      </head>
      <body>
        <div className="App">
          <header className="App-header">
            <h3 style={{ textAlign: 'left' }}>UtilyHub</h3>
            <nav>
              <Link className="App-link" href="/">Home</Link>
              <Link className="App-link" href="/password-generator">Password Generator</Link>
            </nav>
          </header>
          {children}
          <footer>
            Made with love ❤ tiepnvbn@gmail.com
            <br />
            Something cool is coming soon!
          </footer>
        </div>
      </body>
    </html>
  );
}
