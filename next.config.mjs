// GitHub Pages serves this site at https://USERNAME.github.io/REPOSITORY/
// The repository name is read from NEXT_PUBLIC_BASE_PATH (set by the GitHub Actions
// workflow). If it is not set, production builds default to "/portfolio" and
// local development uses "" (so http://localhost:3000 just works).
const isProd = process.env.NODE_ENV === "production";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isProd ? "/portfolio" : "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactStrictMode: true,
};

export default nextConfig;
