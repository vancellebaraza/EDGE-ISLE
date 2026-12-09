import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Lets `next dev` read Cloudflare bindings (none yet in M0; R2/D1 arrive in M14).
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Cache Components are not fully supported by OpenNext on Cloudflare yet, so we
  // stay on classic ISR + revalidateTag (see docs/integrations.md). Redirects, headers
  // and the Sanity image loader are added in M13/M14.
};

export default nextConfig;
