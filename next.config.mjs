/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page is known at build time, so the site is written to `out/` as
  // plain files that Netlify and Vercel can both serve. Remove this line if a
  // page ever needs a server (API routes, cookies, image optimization...).
  output: 'export',
};

export default nextConfig;
