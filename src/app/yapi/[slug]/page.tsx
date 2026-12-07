import type { Metadata } from 'next';
import { PlateView } from '@/components/PlateView';
import { bundles } from '@/data/locales';

export const dynamicParams = false;

export function generateStaticParams() {
  return bundles.tr.chapters.map((ch) => ({ slug: ch.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/yapi/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const ch = bundles.tr.chapters.find((item) => item.slug === slug);
  return ch ? { title: ch.title, description: ch.metaDescription } : {};
}

export default async function YapiDetay({ params }: PageProps<'/yapi/[slug]'>) {
  const { slug } = await params;
  return <PlateView locale="tr" slug={slug} />;
}
