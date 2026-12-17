import { existsSync } from 'node:fs'

// Next copies public/ verbatim, including untracked files from older previews.
for (const dir of ['public/editions/verse', 'public/examples/core']) {
  if (existsSync(dir)) throw new Error(`Move the unreleased review material out of ${dir} before building`)
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
}

export default nextConfig
