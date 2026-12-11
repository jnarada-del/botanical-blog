import { CATEGORIES, type CategoryName, type CategorySlug } from '../config/site';

export function getCategorySlug(name: CategoryName): CategorySlug {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.slug : 'care-guides';
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
