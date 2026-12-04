// OpenNext for Cloudflare.
//
// 4 Dec 2026, speed: every route is static or prerendered and nothing uses
// ISR, so prerendered HTML is read straight from Workers static assets rather
// than re-rendered on each request (first byte was 1.3-2s before this), and
// cache interception answers those hits before Next boots.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
