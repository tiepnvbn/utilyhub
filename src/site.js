// Public address of the hub, used for canonical links and the sitemap. Vercel
// sets this variable to the project's own domain, or to its vercel.app address
// while it has none, so the links follow a domain change on the next deploy.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'utilyhub.com';

export const SITE_URL = `https://${host}`;

export const CONTACT_EMAIL = 'tiepnvbn@gmail.com';

export const addAppUrl = (subject) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

// The hub's site key from https://onlinecount.vercel.app. It is public: every
// visitor's browser sends it. While it is empty, no count is shown.
export const ONLINECOUNT_SITE_KEY = '38c643b1cd5343faba6a478e29da791d';
