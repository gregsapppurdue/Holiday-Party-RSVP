/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/E&L_Logo_Green.png',
        headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }]
      },
      {
        source: '/Vault_Logo_Red.png',
        headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }]
      }
    ];
  },
  reactStrictMode: true,
  output: 'standalone',
}

module.exports = nextConfig

