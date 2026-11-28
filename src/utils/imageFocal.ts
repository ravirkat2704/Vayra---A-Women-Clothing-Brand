/**
 * Ensures off-center editorial images (like 16:9 hero-campaign.jpg where the
 * subject stands on the right) stay centered on the model in portrait/square crops.
 */
export function getImageObjectClass(url?: string): string {
  if (url && url.includes('hero-campaign.jpg')) {
    return 'object-[76%_18%]';
  }
  return 'object-top';
}