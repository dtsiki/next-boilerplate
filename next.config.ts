import type { NextConfig } from "next";

const repoName = "next-boilerplate";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: `/${repoName}`,
  assetPrefix: `/${repoName}/`,
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
