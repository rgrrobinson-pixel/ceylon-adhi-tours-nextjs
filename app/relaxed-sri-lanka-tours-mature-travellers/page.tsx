import { StaticLandingPage, staticLandingMetadata } from '@/lib/staticLandingPage';
import type { LandingPage } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const PAGE: LandingPage = {
  _id: 'static-relaxed-sri-lanka-tours-mature-travellers',
  title: 'Relaxed, Comfortable Sri Lanka Tours for Mature Travellers',
  slug: 'relaxed-sri-lanka-tours-mature-travellers',
  category: 'Travel style',
  eyebrow: 'Your pace, your comfort',
  summary:
    'See the best of Sri Lanka without rushing. A private air-conditioned car, a calm and careful driver, and a plan built around how much you want to do each day.',
  heroImage:
    'https://cdn.sanity.io/images/oxf8mshc/production/c4cdb855fd15d02d1828fcee56f68b7ad7c92057-1000x666.webp?w=1800&fit=max&auto=format',
  ctaLabel: 'Plan a relaxed trip on WhatsApp',
  whatsappMessage: 'Hi Adhi, we would like a relaxed, comfortable tour of Sri Lanka.',
  sections: [
    {
      eyebrow: 'Why travel with Adhi',
      heading: 'Comfort and safety come first',
      points: [
        'Your own private, air-conditioned car, never shared with other guests',
        'A safe, punctual driver who handles the daily planning, so you can simply enjoy the trip',
        'Comfortable drives of about 3 to 4 hours between stops, with breaks along the way',
        'No mileage limit, so short detours and extra stops are never a problem',
        'Adhi carries your luggage to Ella while you ride the famous hill-country train',
      ],
    },
    {
      eyebrow: 'What guests say',
      heading: 'In their own words',
      points: [
        '“He was always punctual and made sure our itinerary included all the must-see places at a comfortable pace… His car is extremely comfortable, especially with my back issues, and he is a skilled and safe driver.”',
        '“We felt we were in safe hands from beginning to end.”',
        '“He handled the daily planning so the trip was completely stress-free.”',
      ],
    },
    {
      eyebrow: 'Your trip, your way',
      heading: 'Slow down whenever you like',
      body:
        'Every itinerary can be changed. Add rest days, spend longer at the beach, skip a steep climb or start later in the morning. Tell Adhi how you like to travel and he will plan each day around it.\n\nThe 14 and 15-day tours suit a relaxed pace best, with more time in each place and beach days on the south coast at the end.',
    },
    {
      eyebrow: 'Prices',
      heading: 'Clear prices for two people',
      body:
        'Private car tours work out at around US$52 to US$57 per day for two people: about US$399 for 7 days, US$569 for 10 days, US$770 for 14 days and US$789 for 15 days. This covers the private car, your driver, fuel, tolls and parking, and the driver’s own meals and accommodation. Hotels, meals and entrance tickets are separate, and Adhi confirms the final price for your route.',
    },
  ],
  faqs: [
    {
      question: 'Is a private tour easier than a coach tour?',
      answer:
        'Yes. You travel only with your own group, stop when you want, and never have to keep up with a large group. Adhi meets you at the airport and looks after the driving and daily plans.',
    },
    {
      question: 'Do we have to climb Sigiriya?',
      answer:
        'No. Sigiriya has about 1,200 steps, so tell Adhi if that is too much. Many highlights, such as Kandy’s Temple of the Tooth, the tea country and the south coast beaches, need much less walking, and Adhi will plan around what suits you.',
    },
    {
      question: 'How long are the drives?',
      answer:
        'Most days have a drive of about 3 to 4 hours, broken up with stops for refreshments, sights and photos.',
    },
    {
      question: 'Can we take extra rest days?',
      answer:
        'Yes. Every route is fully customisable. Adhi can add free days or slow the plan down at any time.',
    },
  ],
  relatedLinks: [
    { label: '14-day tour', href: '/itineraries/14-day-private-sri-lanka-tour' },
    { label: '15-day tour', href: '/itineraries/15-day-private-sri-lanka-tour' },
    { label: 'Ella train with your luggage taken care of', href: '/ella-train-sri-lanka-private-driver' },
    { label: 'Mirissa and the south coast', href: '/private-driver-mirissa-south-coast' },
    { label: 'All itineraries', href: '/itineraries' },
  ],
  seoTitle: 'Relaxed Sri Lanka Tours for Mature Travellers | Ceylon Adhi Tours',
  seoDescription:
    'Comfortable private Sri Lanka tours at a relaxed pace: air-conditioned car, safe and caring driver, rest days whenever you like. From about US$52 a day for two.',
};

export function generateMetadata() {
  return staticLandingMetadata(PAGE);
}

export default function RelaxedToursPage() {
  return <StaticLandingPage fallback={PAGE} />;
}
