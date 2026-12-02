import { isOptimizable, srcSetFor } from '../../shared/imageSrcSet';

/**
 * Spread onto an <img>. In production, adds a srcSet of smaller copies of the
 * same photo; `src` stays the original, so appearance and layout are unchanged.
 * `sizes` must describe how wide the image is actually drawn.
 */
export function responsiveImage(src: string, sizes: string): { src: string; srcSet?: string; sizes?: string } {
  if (!import.meta.env.PROD || !isOptimizable(src)) return { src };
  return { src, srcSet: srcSetFor(src), sizes };
}
