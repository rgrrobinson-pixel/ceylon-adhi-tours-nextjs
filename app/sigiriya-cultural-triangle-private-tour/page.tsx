import { StaticLandingPage, staticLandingMetadata } from '@/lib/staticLandingPage';
import type { LandingPage } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const PAGE: LandingPage = {
  _id: 'static-sigiriya-cultural-triangle-private-tour',
  title: 'Private Tour of Sigiriya and the Cultural Triangle',
  slug: 'sigiriya-cultural-triangle-private-tour',
  category: 'Cultural Triangle',
  eyebrow: 'Sigiriya, Dambulla and Polonnaruwa',
  summary:
    'Climb Sigiriya Rock in the cool of the morning, explore the Dambulla cave temples and see ancient cities, with a private driver who times every visit to beat the heat and the crowds.',
  heroImage:
    'https://cdn.sanity.io/images/oxf8mshc/production/e67a34b0862824f5f5bfc90b4a5c55c1539ad190-1000x666.webp?w=1800&fit=max&auto=format',
  ctaLabel: 'Plan your Cultural Triangle tour on WhatsApp',
  whatsappMessage: 'Hi Adhi, I would like a private tour of Sigiriya and the Cultural Triangle.',
  sections: [
    {
      eyebrow: 'The highlights',
      heading: 'What you will see',
      points: [
        'Sigiriya Lion Rock, a fifth-century palace fortress rising 200 metres from the jungle (UNESCO)',
        'Dambulla Cave Temple, the Golden Temple, with ancient murals and Buddha statues',
        'Polonnaruwa Ancient City, a medieval royal capital (UNESCO)',
        'Sunrise or sunset at Pidurangala Rock, with the best view of Sigiriya',
        'A village tour with a bullock cart ride, catamaran boat ride and village lunch',
        'Optional jeep safari to see wild elephants at Minneriya or Hurulu Eco Park, depending on the elephants’ movements',
      ],
    },
    {
      eyebrow: 'Why go private',
      heading: 'The right sight at the right time',
      body:
        'The Cultural Triangle is hot by midday and Sigiriya gets busy. With your own driver, you start the climb early in the cooler morning light, rest when you need to, and see Dambulla and the villages at an easy pace. Adhi collects you from Colombo Airport and drives you straight to Sigiriya, about 3.5 to 4 hours away.',
    },
    {
      eyebrow: 'Tours that include it',
      heading: 'The first stop on every main tour',
      body:
        'Sigiriya and the Cultural Triangle are usually days 1 to 3 of Adhi’s 7, 10, 14 and 15-day tours, before the hill country, Ella and the south coast. Tours start from about US$399 for 7 days for two people, for the private car and driver. Hotels, meals and entrance tickets are separate.',
    },
  ],
  faqs: [
    {
      question: 'How long should we spend in the Cultural Triangle?',
      answer:
        'Two nights in Sigiriya is a good amount of time to see Sigiriya Rock, Dambulla and a village tour without rushing. Add a day if you want Polonnaruwa or an elephant safari as well.',
    },
    {
      question: 'Is Sigiriya hard to climb?',
      answer:
        'There are about 1,200 steps, and the climb and water gardens take roughly two to three hours. Going early in the morning makes it much more comfortable. If the climb is too much, Adhi can plan the day around other sights.',
    },
    {
      question: 'When is the best time to visit?',
      answer:
        'The Cultural Triangle can be visited all year. The driest, most comfortable weather is usually from January to September. Adhi will confirm conditions for your dates.',
    },
    {
      question: 'When can we see the elephant gathering?',
      answer:
        'Large numbers of wild elephants typically gather at Minneriya from about August to October. Safaris run at other times too, depending on where the elephants are.',
    },
  ],
  relatedLinks: [
    { label: 'Sigiriya and the Cultural Triangle', href: '/destinations/cultural-triangle-sigiriya' },
    { label: 'Sigiriya Lion Rock', href: '/destinations/sigiriya-lion-rock' },
    { label: '7-day tour', href: '/itineraries/7-day-private-sri-lanka-tour' },
    { label: '10-day tour', href: '/itineraries/10-day-private-sri-lanka-tour' },
    { label: 'All itineraries', href: '/itineraries' },
  ],
  seoTitle: 'Sigiriya & Cultural Triangle Private Tour | Ceylon Adhi Tours',
  seoDescription:
    'Private tour of Sigiriya Rock, Dambulla Cave Temple and Polonnaruwa with a local driver-guide. Early climbs, village lunch, elephant safaris. From US$399 for two.',
};

export function generateMetadata() {
  return staticLandingMetadata(PAGE);
}

export default function CulturalTrianglePage() {
  return <StaticLandingPage fallback={PAGE} />;
}
