export const business = {
  name: 'McLean Windows',
  phone: '07949 565403',
  phoneHref: '+447949565403',
  email: 'mcleanwindowsuk@gmail.com',
  area: 'Streatham Hill, London',
  postcode: 'SW2 4TJ',
  source: 'https://nextdoor.co.uk/pages/mclean-windows/',
  instagram: 'https://instagram.com/mcleanwindows',
  recommendations: 11,
  review: {
    author: 'F. T.',
    date: '2 February 2024',
    rating: 5,
    text: 'McLean Windows has been a lovely surprise: reliable, professional and extremely effective, and very nice people. I couldn’t recommend it more as our windows are now perfectly clean! Great work! ⭐⭐⭐⭐⭐',
    excerpt: 'Reliable, professional and extremely effective. And very nice people.',
  },
};

export const photos = {
  hero: 'https://images.pexels.com/photos/6197111/pexels-photo-6197111.jpeg?auto=compress&cs=tinysrgb&w=1400',
  traditional: 'https://images.pexels.com/photos/634007/pexels-photo-634007.jpeg?auto=compress&cs=tinysrgb&w=800',
  reach: 'https://images.pexels.com/photos/6195105/pexels-photo-6195105.jpeg?auto=compress&cs=tinysrgb&w=800',
  home: 'https://images.pexels.com/photos/18654303/pexels-photo-18654303.jpeg?auto=compress&cs=tinysrgb&w=1000',
  detail: 'https://images.pexels.com/photos/6195104/pexels-photo-6195104.jpeg?auto=compress&cs=tinysrgb&w=900',
};

export const services = [
  {
    id: 'traditional',
    title: 'Traditional window cleaning',
    tag: 'THE PERSONAL TOUCH',
    description: 'A hands-on clean for accessible glass. A tried-and-tested approach, with care in the details.',
    image: photos.traditional,
    alt: 'Illustrative stock photo of a cleaner using a squeegee on a large window',
    icon: 'window',
    detail: 'Traditional window cleaning is listed on the McLean Windows profile. Ask which windows, frames and sills can be included in your quote.',
  },
  {
    id: 'reach',
    title: 'Reach & wash cleaning',
    tag: 'A LITTLE EXTRA REACH',
    description: 'For windows that need a longer reach. Tell us about your property and we can discuss access.',
    image: photos.reach,
    alt: 'Illustrative stock photo of a long-reach window-cleaning tool',
    icon: 'droplet',
    detail: 'The profile confirms a reach-and-wash system. The exact equipment, height limit and suitability for your property need to be confirmed with the team.',
  },
  {
    id: 'regular',
    title: 'A clean that fits your life',
    tag: 'LET’S TALK WINDOWS',
    description: 'A one-off refresh or regular window care? Tell us what you need and ask about your options.',
    image: photos.home,
    alt: 'Illustrative stock photo of white-framed windows on a London brick house',
    icon: 'calendar',
    detail: 'One-off and recurring visits are enquiry options, not confirmed service promises. Please ask about availability and frequency.',
  },
];

export const faqs = [
  { question: 'Which areas do you cover?', answer: 'McLean Windows is based in Streatham Hill, London (SW2 4TJ). The full service area is not published. Send your postcode and we can confirm whether your address is covered before you book.' },
  { question: 'How much does window cleaning cost?', answer: 'There are no verified prices on the public listing. The team can quote for your property after you share your postcode and the windows you need cleaned. Please confirm the price and what is included before agreeing to a visit.' },
  { question: 'Do you clean inside and outside?', answer: 'The team lists traditional and reach-and-wash window cleaning. Inside cleaning, frame and sill cleaning, and any extra work should be confirmed with the team when you request a quote.' },
  { question: 'Can you clean upstairs or hard-to-reach windows?', answer: 'The public profile confirms a reach-and-wash system. Please tell us the number of floors and any access restrictions so the team can confirm whether your windows can be cleaned safely.' },
  { question: 'How do I arrange a clean?', answer: 'Call 07949 565403, email mcleanwindowsuk@gmail.com, or use the quote form to prepare an email. The team can confirm availability, the scope of work and the price directly. Sending a quote request does not confirm a booking.' },
  { question: 'Do you offer a guarantee?', answer: 'No guarantee or warranty is published in the sources reviewed. Please ask about the terms before booking. We do not publish an unverified guarantee on this page.' },
];

export const competitors = [
  {
    name: 'Power Clean',
    url: 'https://nextdoor.co.uk/pages/power-clean-london-gb-eng-1/',
    reason: 'Direct local overlap: based in SW2 and explicitly serves Streatham, Brixton, Tulse Hill, Herne Hill, Dulwich and Norwood.',
    rating: '5/5, 5 reviews shown in search results; Nextdoor listing has 5 recommendations.',
    headline: '“Local, friendly and reliable Window Cleaner and Gutter Clearer”',
    cta: 'Nextdoor contact / recommend; phone is not published in the fetched page.',
    pricing: '“Competitive pricing” is claimed; no numeric prices found.',
    guarantee: '[UNKNOWN] No specific guarantee found.',
    strength: 'Clear local coverage, residential and commercial services, flexible scheduling and a specific gutter-cleaning offer.',
  },
  {
    name: 'Dulwich Window Cleaners',
    url: 'https://dulwichwindowcleaners.co.uk',
    evidence: 'https://www.yell.com/biz/dulwich-window-cleaners-london-7850987/',
    reason: 'A nearby direct competitor: Yell lists it 1.5 miles from Streatham Hill; its website names Brixton and Norwood among covered areas.',
    rating: 'Yell: 5.0/5, 8 ratings. Search results also show a separate 7-review Google summary; these are not combined.',
    headline: '“Fast and Reliable cleaning services” (Yell listing).',
    cta: 'Call, SMS or email for a free quote.',
    pricing: 'Free quote advertised; actual cleaning prices not published on the fetched homepage.',
    guarantee: '[UNKNOWN] No specific guarantee found.',
    strength: 'Reach-and-wash method, a clear call/SMS/email route and a nearby local footprint.',
  },
  {
    name: 'KM Window Cleaning',
    url: 'https://thechoiceisclear.co.uk',
    evidence: 'https://www.houzz.com/professionals/window-cleaners/streatham-z18-gb-probr0-bo~t_27209~r_100402780',
    reason: 'Houzz lists KM for Streatham; its own site confirms London residential and commercial window cleaning.',
    rating: 'Houzz: 5/5, 1 review. Trustpilot search results: 4.9/5, 151 reviews; page-by-page counts differ, so not treated as a live total.',
    headline: '“We provide high quality window cleaning services”',
    cta: 'Contact / enquiry route; exact button copy could not be extracted from the fetched page.',
    pricing: '[UNKNOWN] No published numeric prices found.',
    guarantee: '[UNKNOWN] No specific guarantee found.',
    strength: 'A couple-run team, detailed property-care copy, real work photos and a large review footprint on third-party platforms.',
  },
];

export const audit = [
  { title: 'Business & niche', text: 'McLean Windows; window cleaning in London, based in Streatham Hill (SW2 4TJ). The public profile describes a husband-and-wife duo using traditional and reach-and-wash methods.', label: `[VERIFIED: ${business.source}]` },
  { title: 'Contact & hours', text: '07949 565403; mcleanwindowsuk@gmail.com. The listing shows Monday 07:00–15:00, Tuesday and Thursday 07:00–17:00. Other days are blank, not confirmed closed.', label: `[VERIFIED: ${business.source}]` },
  { title: 'Logo, colours & fonts', text: 'No reliable logo asset, CSS or brand font was found. The page uses a text-only business-name placeholder and a proposed navy/orange/cream palette, not an official brand identity.', label: '[UNKNOWN] Official logo, colours and fonts. [INFERRED: proposed design palette; not sampled from a brand asset.]' },
  { title: 'Current positioning & headline', text: 'The public profile says “We are a husband and wife window cleaning duo. We use both traditional and reach and wash system.” No dedicated website was supplied or verified; no current homepage headline is available.', label: `[VERIFIED: ${business.source}] [UNKNOWN] Website headline.` },
  { title: 'Proof assets', text: 'Nextdoor shows 11 recommendations and a 5-star comment by F. T., dated 2 February 2024. This is not an aggregate Google rating. Years in business, licenses, insurance, guarantees and notable clients are unverified.', label: `[VERIFIED: ${business.source}] [UNKNOWN] Other proof assets.` },
  { title: 'Pricing & service scope', text: 'No prices, price tier, interior/exterior scope, recurring schedule, or confirmed coverage beyond the listed base were found.', label: '[UNKNOWN] Owner must confirm service scope, service-area boundaries and pricing.' },
];

export const gaps = [
  { rank: '01', title: 'No verified website or primary enquiry funnel', detail: 'The supplied website is nil. A dedicated page gives quote requests one clear destination; the current website cannot be audited because it was not found.', label: '[INFERRED: supplied website is nil; a dedicated funnel is a conversion hypothesis.]' },
  { rank: '02', title: 'Coverage and pricing are not clear', detail: 'A public Nextdoor enquiry asks whether Mitcham is covered and what a 3-bed house would cost. Make postcode and property details the first step, not a vague contact form.', label: `[VERIFIED: ${business.source}]` },
  { rank: '03', title: 'Trust is spread across a single local profile', detail: 'Competitors publish more detailed service pages and third-party reviews. Bring the real neighbour review and the team story into one place; do not invent ratings.', label: '[INFERRED: comparison of fetched public profiles; not a measured conversion weakness.]' },
  { rank: '04', title: 'No visible response-time or guarantee policy', detail: 'Do not promise same-day quotes or a guarantee without approval. Ask for an owner-approved response window and service terms.', label: '[UNKNOWN] Response-time policy and guarantee.' },
  { rank: '05', title: 'Mobile and speed cannot be benchmarked', detail: 'No current website was provided, so mobile UX, speed, CTA placement, form length and local SEO cannot be scored. These are audit gaps, not proven failures.', label: '[UNKNOWN] Current-site audit metrics.' },
];

export const unknowns = [
  'Official logo file and brand colour/font references',
  'Real team and job photos (permission to publish)',
  'Full service area / postcode boundaries',
  'Confirmed hours, including weekends',
  'Google Business Profile URL and exact public address',
  'Pricing, minimum charge and whether quotes are free',
  'Inside/outside, frames, sills and recurring-visit scope',
  'Insurance and any relevant licence details (if applicable)',
  'Owner-approved guarantee and response-time promise',
  'Email/form delivery setup and enquiry recipient approval',
  'Traffic source, primary goal and conversion baseline',
  'Additional attributed reviews and permission to quote them',
];

export const tests = [
  { rank: 1, name: 'Quote CTA: “Get a quote” vs “Tell us about your windows”', reason: 'Expected highest impact: clearer intent may reduce hesitation. Measure completed enquiries per unique visitor, not button clicks alone.' },
  { rank: 2, name: 'Local proof above the fold vs below the fold', reason: 'Test the real Nextdoor review near the hero. Keep attribution and never imply an aggregate star rating.' },
  { rank: 3, name: 'Postcode-first vs name-first form', reason: 'Coverage is a real enquiry question. Test whether asking for postcode first improves qualified completion; keep the form to four fields.' },
];
