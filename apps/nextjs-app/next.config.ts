import { createVanillaExtractPlugin } from "@vanilla-extract/next-plugin";
import type { NextConfig } from "next";

const withVanillaExtract = createVanillaExtractPlugin({
  // https://vanilla-extract.style/documentation/integrations/next/#unstable_turbopack
  unstable_turbopack: { mode: "auto", glob: ["**/*.css.ts", "**/*.css.tsx"] },
});

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // https://vanilla-extract.style/documentation/integrations/next/#transpiling-vanilla-extract-dependent-libraries
  transpilePackages: ["@nayhoo/ui"],
};

export default withVanillaExtract(nextConfig);
