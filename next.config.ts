import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Lets `next dev` read Cloudflare bindings (none yet in M0; R2/D1 arrive in M14).
initOpenNextCloudflareForDev();

/**
 * Old edgeisle.co.ke (WordPress) addresses -> new pages. Permanent (301) so Google moves over.
 * Keep in step with docs/redirects.md. Next also matches these with a trailing slash.
 */
const OLD_SITE_REDIRECTS = [
  { source: "/services/advertisingbranding", destination: "/services/advertising-pr-digital" },
  {
    source: "/services/b2b-sales-marketing-services",
    destination: "/services/strategy-marketing-communications",
  },
  {
    source: "/services/digital-marketing-strategy",
    destination: "/services/strategy-marketing-communications",
  },
  { source: "/services/public-relations", destination: "/services/advertising-pr-digital" },
  { source: "/corporate/contact", destination: "/contact" },
] as const;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return OLD_SITE_REDIRECTS.map((r) => ({ ...r, permanent: true }));
  },
  // Cache Components are not fully supported by OpenNext on Cloudflare yet, so we
  // stay on classic ISR + revalidateTag (see docs/integrations.md). Headers
  // and the Sanity image loader are added in M13/M14.
};

export default nextConfig;
