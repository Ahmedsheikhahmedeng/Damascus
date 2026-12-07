import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { bundles } from '@/data/locales';

const t = bundles.ar;

export const metadata: Metadata = {
  title: { absolute: `${t.about.titleMeta} | ${t.brand}` },
  description: t.about.descriptionMeta,
};

export default function HakkindaAr() {
  return <AboutView locale="ar" />;
}
