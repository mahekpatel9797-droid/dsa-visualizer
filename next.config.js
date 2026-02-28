// next.config.js
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/
});

const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  // Add any other Next.js config options you had
};

module.exports = withMDX(nextConfig);
