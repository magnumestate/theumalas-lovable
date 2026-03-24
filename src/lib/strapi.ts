// Strapi base URL for images
export const STRAPI_URL = 'http://51.75.141.213:1337';

// Helper to get full image URL from Strapi
export function strapiImage(url: string | null | undefined): string {
  if (!url) return '/placeholder.jpg';
  if (url.startsWith('http')) return url;
  return `${STRAPI_URL}${url}`;
}

// Helper to get srcSet image (base or webp)
export function getSrcSetImage(srcSet: any): string {
  if (!srcSet) return '/placeholder.jpg';
  // Prefer webp, fallback to base
  const img = srcSet.webp || srcSet.base;
  if (!img) return '/placeholder.jpg';
  return strapiImage(img.url);
}

// Get responsive image URL (pick best format from Strapi formats)
export function getResponsiveImage(
  image: any,
  size: 'thumbnail' | 'small' | 'medium' | 'large' = 'large'
): string {
  if (!image) return '/placeholder.jpg';
  if (image.formats && image.formats[size]) {
    return strapiImage(image.formats[size].url);
  }
  return strapiImage(image.url);
}

// Format phone for display
export function formatPhone(phone: string): string {
  return phone.replace(/(\+\d{2})(\d{3})(\d{4})(\d{4})/, '$1 $2 $3 $4');
}
