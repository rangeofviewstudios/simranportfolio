import type { MetadataRoute } from 'next';
import { site } from '@/data/content';
import { writing } from '@/data/writing';
import { conceptWorkLive, madeTogether } from '@/data/conceptWork';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    // Only while the case study is live, so the sitemap never lists a hidden page.
    ...(conceptWorkLive
      ? [{ url: `${site.url}${madeTogether.href}`, changeFrequency: 'yearly' as const, priority: 0.8 }]
      : []),
    ...writing.map((p) => ({ url: `${site.url}/writing/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
