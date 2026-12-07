import type { Metadata } from 'next';
import { PlateView } from '@/components/PlateView';
import { bundles } from '@/data/locales';

export const dynamicParams = false;

export function generateStaticParams() {
  return bundles.ar.chapters.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/ar/yapi/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const ch = bundles.ar.chapters.find((item) => item.slug === slug);
  return ch ? { title: { absolute: `${ch.title} | ${bundles.ar.brand}` }, description: ch.metaDescription } : {};
}

export default async function YapiDetayAr({ params }: PageProps<'/ar/yapi/[slug]'>) {
  const { slug } = await params;
  return <PlateView locale="ar" slug={slug} />;
}
