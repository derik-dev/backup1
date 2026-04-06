import { realpathSync } from 'node:fs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: realpathSync(process.cwd()),
  },
};

export default nextConfig;
