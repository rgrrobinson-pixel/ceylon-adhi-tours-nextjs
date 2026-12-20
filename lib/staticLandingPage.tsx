import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/getContent';
import { getLandingPageBySlug } from '@/lib/getPages';
import { resolveImageUrl } from '@/lib/resolveImage';
import { LandingPageView } from '@/components/LandingPageView';
import type { LandingPage } from '@/lib/types';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ceylonadhitours.com';

// Shared helpers for landing pages whose content is built into the code.
// If a Landing Page with the same slug is published in the Studio, that
// version is shown instead, so the page can be moved into the editor later.

export async function staticLandingMetadata(fallback: LandingPage): Promise<Metadata> {
  const fromStudio = await getLandingPageBySlug(fallback.slug);
  const page = fromStudio || fallback;
  const { content } = await getSiteContent();
  const path = `/${fallback.slug}`;
  const title = page.seoTitle || `${page.title} | ${content.settings.businessName}`;
  const description = page.seoDescription || page.summary;
  const ogImage = page.heroImage ? resolveImageUrl(page.heroImage, 1200) : null;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: content.settings.businessName,
      images: ogImage ? [{ url: ogImage, width: 1200, alt: page.title }] : undefined,
    },
  };
}

export async function StaticLandingPage({ fallback }: { fallback: LandingPage }) {
  const [fromStudio, { content }] = await Promise.all([
    getLandingPageBySlug(fallback.slug),
    getSiteContent(),
  ]);
  return <LandingPageView landingPage={fromStudio || fallback} content={content} />;
}
