/** @type {import('next').NextConfig} */
const repo = "testing-next-static";

const nextConfig = {
  output: "export",

  basePath: `/${repo}`,
  assetPrefix: `/${repo}/`,

  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
