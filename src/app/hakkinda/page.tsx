import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { bundles } from '@/data/locales';

const t = bundles.tr;

export const metadata: Metadata = {
  title: t.about.titleMeta,
  description: t.about.descriptionMeta,
};

export default function Hakkinda() {
  return <AboutView locale="tr" />;
}
