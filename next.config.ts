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
        source: "/bolivia/boliviamain.html",
        destination: "/countries/bolivia",
        permanent: true,
      },
      {
        source: "/chile/chilemain.html",
        destination: "/countries/chile",
        permanent: true,
      },
      {
        source: "/ecuador/ecuador.html",
        destination: "/countries/ecuador",
        permanent: true,
      },
      {
        source: "/uruguay/uruguay.html",
        destination: "/countries/uruguay",
        permanent: true,
      },
      {
        source: "/guatemala/gmain.html",
        destination: "/countries/guatemala",
        permanent: true,
      },
      {
        source: "/costarica/costa.html",
        destination: "/countries/costa-rica",
        permanent: true,
      },
      {
        source: "/panama/panamamain.html",
        destination: "/countries/panama",
        permanent: true,
      },
      {
        source: "/extra/:slug.html",
        destination: "/countries/:slug",
        permanent: true,
      },
      {
        source: "/peru/:section/:article",
        destination: "/countries/peru",
        permanent: true,
      },
      {
        source: "/peru/:article",
        destination: "/countries/peru",
        permanent: true,
      },
      {
        source: "/brazil/carnival/:slug*",
        destination: "/countries/brazil#carnival",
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
        source: "/extend.html",
        destination: "/muchicard?renew=1",
        permanent: true,
      },
      {
        source: "/muchicard-sa/:country.html",
        destination: "/muchicard/:country",
        permanent: true,
      },
      {
        source: "/muchicard-ca/:country.html",
        destination: "/muchicard/:country",
        permanent: true,
      },
      {
        source: "/muchicard-il/:slug.html",
        destination: "/tools",
        permanent: true,
      },
      {
        source: "/muchibus.html",
        destination: "/tools#muchibus",
        permanent: true,
      },
      {
        source: "/max.html",
        destination: "/tools#max-card",
        permanent: true,
      },
      {
        source: "/max",
        destination: "/tools#max-card",
        permanent: true,
      },
      {
        source: "/insurance.html",
        destination: "/tools#doctor-insurance",
        permanent: true,
      },
      {
        source: "/general/:slug",
        destination: "/tools#communities-heading",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
