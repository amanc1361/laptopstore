import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/src/components/ui';
import { getContentPage } from '@/src/lib/api';
import { mediaUrl } from '@/src/lib/format';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getContentPage(slug);
  if (!page) return {};
  return {
    title: page.seo?.title || page.title,
    description: page.seo?.description,
    alternates: page.seo?.canonical_url ? { canonical: page.seo.canonical_url } : undefined,
    robots: page.seo?.robots,
    openGraph: page.seo?.og_image_url ? { images: [mediaUrl(page.seo.og_image_url)] } : undefined,
  };
}

export default async function ContentPageRoute({ params }: Props) {
  const { slug } = await params;
  const page = await getContentPage(slug);
  if (!page) notFound();
  return <div className="wrap narrow"><PageHeader title={page.title}/><article className="panel content-page"><p>{page.body}</p></article></div>;
}
