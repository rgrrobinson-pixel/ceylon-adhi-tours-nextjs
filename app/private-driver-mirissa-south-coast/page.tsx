import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/getContent';
import { getLandingPageBySlug } from '@/lib/getPages';
import { resolveImageUrl } from '@/lib/resolveImage';
import { LandingPageView } from '@/components/LandingPageView';
import type { LandingPage } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ceylonadhitours.com';

const PAGE_PATH = '/private-driver-mirissa-south-coast';

// Built-in content. If a Landing Page with the same slug is published in the
// Studio, that version is shown instead, so this page can be edited there later.
const FALLBACK: LandingPage = {
  _id: 'static-private-driver-mirissa-south-coast',
  title: 'Private Driver for Mirissa and the South Coast',
  slug: PAGE_PATH.slice(1),
  category: 'South coast',
  eyebrow: 'Local to the south coast',
  summary:
    'Adhi was born and raised in Dondra, just along the coast from Mirissa. Travel the south coast of Sri Lanka with a driver-guide who calls it home: beaches, Galle Fort, whale watching and the quiet local places most visitors miss.',
  heroImage:
    'https://cdn.sanity.io/images/oxf8mshc/production/cbfb057c888de67714c78e3f48b86686b9fcb2ae-3992x2992.jpg?w=1800&fit=max&auto=format',
  ctaLabel: 'Plan your south coast trip on WhatsApp',
  whatsappMessage: 'Hi Adhi, I would like to plan a trip to Mirissa and the south coast.',
  sections: [
    {
      eyebrow: 'Why travel with Adhi',
      heading: 'A south coast local, not just a driver',
      body:
        'Adhi grew up in Dondra (Devinuwara), home to the tallest lighthouse in Sri Lanka. Mirissa and the southern coast are his favourite part of the country: the beaches, the sunsets, the whale watching and the relaxed village life.\n\nHe enjoys showing guests the famous sights and the peaceful local lifestyle too. Sometimes he even shares a traditional Sri Lankan lunch with his guests, so they can taste achcharu, chilli paste and wambatu moju the way local families make them.',
    },
    {
      eyebrow: 'Things to see and do',
      heading: 'Highlights of the south coast',
      points: [
        'Mirissa Beach and sunset at Coconut Tree Hill',
        'Whale watching from Mirissa (optional, paid separately)',
        'Galle Fort, a UNESCO World Heritage Site',
        'Madu River boat safari through the mangroves',
        'Turtle conservation centre',
        'Hikkaduwa and Tangalle beaches',
        'Dondra Head lighthouse, the tallest in Sri Lanka',
        'Yala National Park jeep safari (optional, paid separately)',
      ],
    },
    {
      eyebrow: 'How it works',
      heading: 'Your trip, your pace',
      points: [
        'Spend a few days on the south coast, or finish a longer Sri Lanka tour there',
        'The drive from Colombo Airport to Mirissa takes about 2.5 to 3 hours',
        'Private air-conditioned car for couples and small groups; Toyota van for larger groups',
        'Activities such as whale watching and safaris are arranged with trusted local partners and paid separately',
        'Hotels, meals and entrance tickets are usually separate, so you stay in control of your budget',
      ],
    },
    {
      eyebrow: 'Prices',
      heading: 'Clear prices for two people',
      body:
        'Tours start from US$319 for 4 days. Longer tours work out at around US$52 to US$57 per day, and every one of Adhi’s 7, 10, 14 and 15-day itineraries finishes on the south coast. Prices are for the vehicle and driver, and Adhi confirms the final price for your route.',
    },
  ],
  faqs: [
    {
      question: 'Is Adhi from the south coast?',
      answer:
        'Yes. Adhi was born and raised in Dondra (Devinuwara), near Mirissa, and still lives in the area. Mirissa and the southern coast are his favourite part of Sri Lanka.',
    },
    {
      question: 'Can you arrange whale watching in Mirissa?',
      answer:
        'Yes. Adhi arranges whale watching with trusted local partners. It is optional and paid separately. Whale watching is seasonal, so ask Adhi about dates and current prices when you plan your trip.',
    },
    {
      question: 'How long is the drive from Colombo Airport to Mirissa?',
      answer: 'About 2.5 to 3 hours, depending on traffic.',
    },
    {
      question: 'Can we combine the south coast with Sigiriya, Kandy and Ella?',
      answer:
        'Yes. Adhi’s 7, 10, 14 and 15-day itineraries cover the Cultural Triangle and hill country and finish with beach time on the south coast. Every route can be changed to suit you.',
    },
    {
      question: 'How do I book?',
      answer:
        'Message Adhi on WhatsApp with your dates, group size and the places you would like to see. He will reply with a suggested route and a quote.',
    },
  ],
  relatedLinks: [
    { label: 'Mirissa and Coconut Tree Hill', href: '/destinations/mirissa-beach-coconut-tree-hill' },
    { label: 'Galle Fort', href: '/destinations/galle-south-coast' },
    { label: 'Tangalle Beach', href: '/destinations/tangalle-beach-sri-lanka' },
    { label: 'Yala safari', href: '/destinations/yala-national-park-safari' },
    { label: 'All itineraries', href: '/itineraries' },
    { label: 'Home', href: '/' },
  ],
  seoTitle: 'Mirissa & South Coast Private Driver | Ceylon Adhi Tours',
  seoDescription:
    'Private driver-guide for Mirissa and Sri Lanka’s south coast, from a local born in Dondra. Galle Fort, whale watching, beaches. From US$319 for two.',
};

export async function generateMetadata(): Promise<Metadata> {
  const fromStudio = await getLandingPageBySlug(PAGE_PATH.slice(1));
  const page = fromStudio || FALLBACK;
  const { content } = await getSiteContent();
  const title = page.seoTitle || `${page.title} | ${content.settings.businessName}`;
  const description = page.seoDescription || page.summary;
  const ogImage = page.heroImage ? resolveImageUrl(page.heroImage, 1200) : null;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: PAGE_PATH },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${PAGE_PATH}`,
      siteName: content.settings.businessName,
      images: ogImage ? [{ url: ogImage, width: 1200, alt: page.title }] : undefined,
    },
  };
}

export default async function MirissaSouthCoastPage() {
  const [fromStudio, { content }] = await Promise.all([
    getLandingPageBySlug(PAGE_PATH.slice(1)),
    getSiteContent(),
  ]);
  return <LandingPageView landingPage={fromStudio || FALLBACK} content={content} />;
}
