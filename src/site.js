// Public address of the hub, used for canonical links and the sitemap. Vercel
// sets this variable to the project's own domain, or to its vercel.app address
// while it has none, so the links follow a domain change on the next deploy.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'utilyhub.com';

export const SITE_URL = `https://${host}`;

export const CONTACT_EMAIL = 'tiepnvbn@gmail.com';

export const ADD_APP_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Add my app to UtilyHub')}`;
