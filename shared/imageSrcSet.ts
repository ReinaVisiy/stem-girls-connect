/**
 * Smaller copies of the same photos for phones and small screens, made by
 * Vercel's image service. The original file is never replaced and stays the
 * fallback `src`; only the bytes sent to the browser shrink.
 */
export const IMAGE_WIDTHS = [480, 640, 828, 1080, 1200, 1920] as const;
export const IMAGE_QUALITY = 80;

const OWN_STORAGE_HOST = 'yhdndlbbbgfnojwyoobr.supabase.co';

export function isOptimizable(src: string | null | undefined): src is string {
  if (!src) return false;
  const path = src.split('?')[0].toLowerCase();
  if (!/\.(jpe?g|png|webp)$/.test(path)) return false;
  if (src.startsWith('/')) return !src.startsWith('//');
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && url.hostname === OWN_STORAGE_HOST;
  } catch {
    return false;
  }
}

export function optimizedUrl(src: string, width: number): string {
  return `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=${IMAGE_QUALITY}`;
}

export function srcSetFor(src: string): string {
  return IMAGE_WIDTHS.map((width) => `${optimizedUrl(src, width)} ${width}w`).join(', ');
}
