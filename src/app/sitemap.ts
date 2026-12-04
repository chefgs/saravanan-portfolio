import type { MetadataRoute } from 'next';
import { caseStudies } from '@/data/case-studies';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/workshops', ...caseStudies.map((study) => `/case-studies/${study.slug}`)];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).toString() }));
}
