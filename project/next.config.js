/** @type {import('next').NextConfig} */
const nextConfig = {
  // Принудительно используем webpack вместо turbopack
  // (turbopack не работает с кириллицей в путях Windows)
};

module.exports = nextConfig;
