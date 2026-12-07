import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { bundles } from '@/data/locales';

const t = bundles.en;

export const metadata: Metadata = {
  title: { absolute: `${t.about.titleMeta} | ${t.brand}` },
  description: t.about.descriptionMeta,
};

export default function HakkindaEn() {
  return <AboutView locale="en" />;
}
