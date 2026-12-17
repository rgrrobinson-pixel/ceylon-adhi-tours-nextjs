import { urlForImage } from '@/sanity/lib/image';
import type { ImageSource } from './types';

/**
 * Turn any image source into a usable URL string.
 *  - Plain strings (sample content) are returned as-is.
 *  - Sanity image objects are run through the image-url builder.
 *  - Anything else returns null so the component can render a graceful
 *    fallback instead of a broken <img>.
 */
export function resolveImageUrl(
  source: ImageSource,
  width?: number
): string | null {
  if (!source) return null;
  if (typeof source === 'string') return source;

  const builder = urlForImage(source as never);
  if (!builder) return null;
  return width ? builder.width(width).url() : builder.url();
}

/**
 * Responsive srcSet for large hero images: phones get a small, modern-format
 * file instead of the full 1800px image. Returns null for plain strings.
 */
export function resolveImageSrcSet(
  source: ImageSource,
  widths: number[] = [640, 960, 1280, 1800]
): string | null {
  if (!source || typeof source === 'string') return null;
  const builder = urlForImage(source as never);
  if (!builder) return null;
  return widths
    .map((w) => `${builder.width(w).auto('format').quality(70).url()} ${w}w`)
    .join(', ');
}
