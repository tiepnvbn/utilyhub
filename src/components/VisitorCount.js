import Script from 'next/script';
import { ONLINECOUNT_SITE_KEY } from '../site';

// The online badge from OnlineCount, one of the hub's own apps. Its script draws
// the badge inside #visitor-count and refreshes it by itself.
export default function VisitorCount({ t }) {
  if (!ONLINECOUNT_SITE_KEY) return null;

  return (
    <>
      <div id="visitor-count" className="mt-4 min-h-[34px]" />
      <Script
        src="https://onlinecount.vercel.app/embed.js"
        data-site={ONLINECOUNT_SITE_KEY}
        data-target="#visitor-count"
        data-label-online={t.online}
        data-label-total={t.total}
      />
    </>
  );
}
