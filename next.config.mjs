/**
 * Creative & Co — Next.js (App Router) configured for a GitHub Pages
 * project site at  https://<user>.github.io/Creative-CO/
 *
 * `output: 'export'` produces a fully static site in `out/`.
 * `basePath` is the repo sub-path; it is applied in dev too so that the
 * hard-coded `/Creative-CO/assets/...` URLs in the ported CSS/JS resolve
 * identically in `next dev` and on GitHub Pages.
 *
 * If you fork this under a different repo name, change BASE_PATH below and
 * run a find/replace of `/Creative-CO/` across `styles/` and `public/page/`.
 *
 * @type {import('next').NextConfig}
 */
const BASE_PATH = '/Creative-CO';

const nextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: {
    // GitHub Pages has no image-optimization server.
    unoptimized: true,
  },
  // Surface the base path to client code that needs to build asset URLs.
  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
  },
};

export default nextConfig;
