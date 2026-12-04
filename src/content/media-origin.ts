/**
 * Where the films are served from (4 Dec 2026).
 *
 * Workers static assets answer a Range request with the whole file (200, not
 * 206), so a 4-16 MB film had to download completely before its first frame —
 * the loader sat at 80% and the hero never played. The webm files live in the
 * R2 bucket `yachatdac-media`, on its own domain, which streams properly.
 * Re-upload with the same key when a film changes.
 */
export const MEDIA_ORIGIN = "https://media.yachatdac.com.au";
