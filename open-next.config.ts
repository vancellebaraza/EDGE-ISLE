import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// M0: defaults only. R2 incremental cache + D1 tag cache are added in M14
// (docs/integrations.md), once the Edge Isle Cloudflare account exists.
export default defineCloudflareConfig();
