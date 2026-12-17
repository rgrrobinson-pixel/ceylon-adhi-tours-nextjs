import type { Metadata } from 'next';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import {
  Fraunces,
  Inter,
  Space_Grotesk,
  Plus_Jakarta_Sans,
  Libre_Baskerville,
  Inter_Tight,
} from 'next/font/google';

// Fonts are self-hosted by Next.js (no render-blocking requests to Google).
// Only the 'classic' theme's fonts are preloaded; the others load if chosen.
const fraunces = Fraunces({ subsets: ['latin'], axes: ['opsz'], variable: '--ff-fraunces', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--ff-inter', display: 'swap' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--ff-space-grotesk', display: 'swap', preload: false });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--ff-jakarta', display: 'swap', preload: false });
const baskerville = Libre_Baskerville({ subsets: ['latin'], weight: ['400', '700'], variable: '--ff-baskerville', display: 'swap', preload: false });
const interTight = Inter_Tight({ subsets: ['latin'], variable: '--ff-inter-tight', display: 'swap', preload: false });
const fontVars = [fraunces, inter, spaceGrotesk, jakarta, baskerville, interTight].map((f) => f.variable).join(' ');
import { getSiteContent } from '@/lib/getContent';
import { resolveImageUrl } from '@/lib/resolveImage';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ceylonadhitours.com';

/**
 * Metadata is driven by the CMS content (siteSettings + hero), with a safe
 * fallback when no Sanity project is configured yet.
 */
export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getSiteContent();
  const { settings, hero, about } = content;

  const title = settings.tagline
    ? `${settings.businessName} - ${settings.tagline}`
    : settings.businessName;
  const description =
    hero.subheadline ||
    settings.tagline ||
    `${settings.businessName}${
      settings.areaServed ? ` in ${settings.areaServed}` : ''
    }.`;

  // Social preview image: prefer the hero photo, fall back to the portrait or
  // logo. A real photo previews far better than a blank card when links are
  // shared (WhatsApp, Facebook, etc.).
  const ogSource = hero.heroImage || about?.portrait || settings.logo;
  const ogImage = ogSource ? resolveImageUrl(ogSource, 1200) : null;
  const images = ogImage ? [{ url: ogImage, width: 1200, alt: title }] :
    undefined;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: SITE_URL,
      siteName: settings.businessName,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Read the brand colour from the CMS so the whole site re-themes when the
  // owner changes it. Falls back to the default teal.
  const { content } = await getSiteContent();
  const brand = content.settings.primaryColor || '#0f766e';

  // Website style chosen by the owner in the Studio. Falls back to 'classic'.
  const allowedThemes = ['classic', 'bold', 'minimal'] as const;
  const theme = (allowedThemes as readonly string[]).includes(
    content.settings.theme as string,
  )
    ? (content.settings.theme as string)
    : 'classic';

  // WhatsApp number for the assistant's handoff button. Driven by the CMS so
  // the owner can change it; falls back to Adhi's known number.
  const whatsapp = content.settings.whatsappNumber || '94701119491';

  return (
    <html lang="en" data-theme={theme} className={fontVars}>
      <body>
        <div
          style={{ ['--brand' as string]: brand }}
        >
          {children}
        </div>
        {/* Chat assistant switched off 13 Dec 2026 (never connected). Re-enable: import ChatWidget and render <ChatWidget accent={brand} whatsapp={whatsapp} /> */}
      <Analytics />
      </body>
    </html>
  );
}
