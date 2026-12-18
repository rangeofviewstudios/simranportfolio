import type { MetadataRoute } from 'next';
import { site } from '@/data/content';
import { writing } from '@/data/writing';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    ...writing.map((p) => ({ url: `${site.url}/writing/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
