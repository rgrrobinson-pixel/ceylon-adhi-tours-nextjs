import { StaticLandingPage, staticLandingMetadata } from '@/lib/staticLandingPage';
import type { LandingPage } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const PAGE: LandingPage = {
  _id: 'static-ella-train-sri-lanka-private-driver',
  title: 'The Ella Train, Without the Luggage Worry',
  slug: 'ella-train-sri-lanka-private-driver',
  category: 'Hill country',
  eyebrow: 'Ella train with a private driver',
  summary:
    'Ride one of Sri Lanka’s most beautiful train journeys through the tea country, while Adhi drives your luggage ahead and meets you at Ella Railway Station.',
  heroImage:
    'https://cdn.sanity.io/images/oxf8mshc/production/5dc05792c49e0677015ffd4d36bf606442bef7fd-3072x4608.jpg?w=1800&fit=max&auto=format',
  ctaLabel: 'Plan your Ella train day on WhatsApp',
  whatsappMessage: 'Hi Adhi, I would like a tour that includes the train to Ella.',
  sections: [
    {
      eyebrow: 'How it works',
      heading: 'You ride the train. Adhi takes care of the rest.',
      points: [
        'Adhi drops you at the station in the Nuwara Eliya area for the train to Ella',
        'You travel light while Adhi drives your luggage to Ella by road',
        'He meets you at Ella Railway Station and takes you to your hotel',
        'No dragging suitcases through crowded carriages or worrying about where to leave them',
      ],
    },
    {
      eyebrow: 'The journey',
      heading: 'Tea country from the train window',
      body:
        'The train winds through lush tea plantations, misty mountains, green valleys and small hill-country villages. After a few days on the road, it is a relaxing and very different way to see the hill country.',
    },
    {
      eyebrow: 'In and around Ella',
      heading: 'What to see once you arrive',
      points: [
        'Nine Arch Bridge',
        'Little Adam’s Peak, an easy hike with mountain views',
        'Ravana Falls, on the way south from Ella',
        'Optional Sri Lankan cooking class',
      ],
    },
    {
      eyebrow: 'Tours that include it',
      heading: 'Part of Adhi’s 7, 10 and 14-day tours',
      body:
        'The Ella train day is part of Adhi’s 7-day tour (about US$399 for two people), 10-day tour (about US$569) and 14-day tour (about US$770), and it can be added to any route. Prices are for the private car and driver. Hotels, meals, entrance tickets and train tickets are separate.',
    },
  ],
  faqs: [
    {
      question: 'Does Adhi book the train tickets?',
      answer:
        'No. Guests buy their own train tickets, and seats depend on availability, so it is best to arrange them early. Adhi plans the rest of the day around your train time.',
    },
    {
      question: 'What happens to our luggage?',
      answer:
        'You take only a small day bag on the train. Adhi drives your luggage to Ella by road and meets you at Ella Railway Station.',
    },
    {
      question: 'What if we can’t get train tickets?',
      answer:
        'You still travel to Ella with Adhi in your private car through the same hill country, so the day goes ahead either way.',
    },
    {
      question: 'Can we add the Ella train to a custom tour?',
      answer:
        'Yes. Every route is fully customisable. Tell Adhi your dates and he will build the train journey into your plan.',
    },
  ],
  relatedLinks: [
    { label: 'Nanu Oya to Ella train', href: '/destinations/nanu-oya-to-ella-train-ride' },
    { label: 'Ella and the hill country', href: '/destinations/ella-sri-lanka' },
    { label: '7-day tour', href: '/itineraries/7-day-private-sri-lanka-tour' },
    { label: '10-day tour', href: '/itineraries/10-day-private-sri-lanka-tour' },
    { label: '14-day tour', href: '/itineraries/14-day-private-sri-lanka-tour' },
    { label: 'All itineraries', href: '/itineraries' },
  ],
  seoTitle: 'Ella Train with a Private Driver | Ceylon Adhi Tours',
  seoDescription:
    'Ride the scenic train to Ella while your private driver takes your luggage and meets you at the station. Part of Adhi’s 7, 10 and 14-day tours.',
};

export function generateMetadata() {
  return staticLandingMetadata(PAGE);
}

export default function EllaTrainPage() {
  return <StaticLandingPage fallback={PAGE} />;
}
