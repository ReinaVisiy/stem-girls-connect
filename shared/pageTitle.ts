/** Consistent public page titles for both crawler HTML and the SPA. */
export function formatPageTitle(title: string): string {
  const brand = 'STEM Girls Connect';
  const parts = title.trim().split(/\s+\|\s+|\s+-\s+/);
  const remaining = parts.filter(part => part.toLowerCase() !== brand.toLowerCase());
  return [brand, ...remaining].join(' - ');
}
