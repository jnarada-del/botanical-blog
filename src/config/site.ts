export const SITE = {
  name: 'Verdant Bench',
  tagline: 'Evidence-based indoor plant care, soil science, and home gardening.',
  description:
    'Practical, botanically grounded indoor plant care guides, troubleshooting diagnostics, soil & light science, and pet-safe plant recommendations.',
  url: 'https://botanical-blog.jnarada.workers.dev',
  email: 'hello@verdantbench.com',
  author: 'Verdant Bench Editorial',
  language: 'en-US',
  twitterHandle: '@verdantbench',
  formAction: 'https://formspree.io/f/your-form-id', // Replace with Formspree or Web3Forms endpoint
} as const;

export const CATEGORIES = [
  {
    name: 'Care Guides',
    slug: 'care-guides',
    description: 'Species-specific watering, light, humidity, and repotting schedules.',
  },
  {
    name: 'Troubleshooting',
    slug: 'troubleshooting',
    description: 'Diagnose yellow leaves, root rot, pests, and environmental stress.',
  },
  {
    name: 'Soil & Light',
    slug: 'soil-and-light',
    description: 'Aroid mixes, drainage physics, foot-candles, and grow light setups.',
  },
  {
    name: 'Pet-Safe',
    slug: 'pet-safe',
    description: 'ASPCA-aligned non-toxic houseplants safe for cats and dogs.',
  },
] as const;

export type CategoryName = (typeof CATEGORIES)[number]['name'];
export type CategorySlug = (typeof CATEGORIES)[number]['slug'];
