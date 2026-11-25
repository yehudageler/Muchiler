import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/peru/perumain.html",
        destination: "/countries/peru",
        permanent: true,
      },
      {
        source: "/brazil/brazil.html",
        destination: "/countries/brazil",
        permanent: true,
      },
      {
        source: "/argentina/argentinamain.html",
        destination: "/countries/argentina",
        permanent: true,
      },
      {
        source: "/colombia/colombia.html",
        destination: "/countries/colombia",
        permanent: true,
      },
      {
        source: "/mexico/mexmain.html",
        destination: "/countries/mexico",
        permanent: true,
      },
      {
        source: "/nicaragua/nica.html",
        destination: "/countries/nicaragua",
        permanent: true,
      },
      {
        source: "/muchicard.html",
        destination: "/muchicard",
        permanent: true,
      },
      {
        source: "/muchicard-signup.html",
        destination: "/muchicard?signup=1",
        permanent: true,
      },
      {
        source: "/muchicard-sa/:country.html",
        destination: "/muchicard?country=:country",
        permanent: true,
      },
      {
        source: "/muchibus.html",
        destination: "/tools",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
