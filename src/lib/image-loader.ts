/**
 * next/image loader → Cloudflare Image Transformations (4 Dec 2026).
 *
 * The Worker's IMAGES binding resized on every request (2-4s, some failures);
 * serving masters as-is shipped 1-3 MB photographs. Zone transformations
 * resize once at the edge and cache the result. Enabled on yachatdac.com.au
 * only (free tier: 5,000 unique transformations a month), so URLs are
 * absolute to that zone and work from workers.dev too. Development serves the
 * file untouched.
 */
const ZONE = "https://yachatdac.com.au";

export default function cloudflareLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (process.env.NODE_ENV === "development" || !src.startsWith("/")) return src;
  if (src.endsWith(".svg")) return src;
  return `${ZONE}/cdn-cgi/image/width=${width},quality=${quality ?? 75},format=auto${src}`;
}
