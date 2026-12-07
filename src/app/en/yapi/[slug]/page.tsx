import type { Metadata } from 'next';
import { PlateView } from '@/components/PlateView';
import { bundles } from '@/data/locales';

export const dynamicParams = false;

export function generateStaticParams() {
  return bundles.en.chapters.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/en/yapi/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const ch = bundles.en.chapters.find((item) => item.slug === slug);
  return ch ? { title: { absolute: `${ch.title} | ${bundles.en.brand}` }, description: ch.metaDescription } : {};
}

export default async function YapiDetayEn({ params }: PageProps<'/en/yapi/[slug]'>) {
  const { slug } = await params;
  return <PlateView locale="en" slug={slug} />;
}
