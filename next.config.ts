import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook лежить у public/storybook, а Next.js не відкриває index.html
  // у теці сам. /storybook/ спершу втрачає косу риску, тому правило без неї.
  redirects: async () => [
    {
      source: "/storybook",
      destination: "/storybook/index.html",
      permanent: false,
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
