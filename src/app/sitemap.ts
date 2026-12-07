import type { MetadataRoute } from 'next';
import { chapters, LOCALES, localePrefix, site } from '@/data/locales';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: string[] = [];
  for (const loc of LOCALES) {
    const pre = localePrefix(loc);
    paths.push(`${pre}/`, `${pre}/hakkinda/`, ...chapters.map((ch) => `${pre}/yapi/${ch.slug}/`));
  }
  return paths.map((path) => ({
    url: `${site.url}${path}`,
  }));
}
