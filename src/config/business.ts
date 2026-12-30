export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  hours: string;
  copyrightYear: number;
  serviceRegion: string;
  locations: {
    name: string;
    address: string;
    phone: string;
    phoneHref: string;
    hours: string;
  }[];
  socialLinks: {
    label: string;
    href: string;
  }[];
}

export const BUSINESS: BusinessConfig = {
  name: 'Demo Plumbing Company',
  shortName: 'Demo Plumbing',
  tagline: 'Great Service Starts Here',
  phone: '+1 (555) 123-4567',
  phoneHref: 'tel:+15551234567',
  email: 'info@exampleplumbing.com',
  emailHref: 'mailto:info@exampleplumbing.com',
  address: '123 Main Street, USA',
  hours: 'Mon–Sun: 7 AM – 8 PM',
  copyrightYear: 2026,
  serviceRegion: 'Your Local Metro Area',
  locations: [
    {
      name: 'Main Service Hub',
      address: '123 Main Street, USA',
      phone: '+1 (555) 123-4567',
      phoneHref: 'tel:+15551234567',
      hours: 'Mon–Sun: 7 AM – 8 PM',
    },
    {
      name: 'Eastside Dispatch',
      address: '123 Main Street, USA',
      phone: '+1 (555) 123-4567',
      phoneHref: 'tel:+15551234567',
      hours: 'Mon–Sun: 7 AM – 8 PM',
    },
  ],
  socialLinks: [
    { label: 'Nextdoor', href: '#contact' },
    { label: 'Google Maps', href: '#service-areas' },
    { label: 'Yelp', href: '#reviews' },
  ],
};

export const MEDIA = {
  hero: '/src/assets/images/hero_plumber_family_home_1798613784282.jpg',
  serviceVan: '/src/assets/images/service_van_local_1798613783997.jpg',
  plumbingCare: '/src/assets/images/plumbing_care_bathroom_1798613784897.jpg',
  brandPromise: '/src/assets/images/brand_promise_craftsman_1798613787166.jpg',
  fleetPanoramic: '/src/assets/images/fleet_panoramic_team_1798613787330.jpg',
  communityDog: '/src/assets/images/community_dog_plumber_1798613789469.jpg',
};

export const TRUST_REASONS = [
  {
    title: 'Truly Locally Owned',
    description:
      'Rooted right here in our community — no franchises, no outside investors, just neighbors committed to honest, local service.',
  },
  {
    title: 'Highly Trained Tradesmen',
    description:
      'Our pros are true craftsmen, trained in-house to get the job done right — with skill, pride, and respect for your home.',
  },
  {
    title: 'Your Piping and Drain Specialist',
    description:
      'From everyday leaks to full system installs, we are the dedicated plumbing team that knows your home piping inside and out.',
  },
];

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  links: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'basics',
    title: 'Plumbing Basics',
    subtitle: 'Plumbing you use every day, done right.',
    links: [
      'Bathroom Plumbing',
      'Kitchen Plumbing',
      'Garbage Disposal',
      'Toilets',
      'Hose Spigots',
      'Plumbing Inspection',
    ],
  },
  {
    id: 'drains',
    title: 'Drains & Sewers',
    subtitle: 'Flow problems above ground and fixes below it.',
    links: [
      'Drain Services',
      'Sewer Solutions',
      'Trenchless Sewer',
      'Main Drain Clearing',
      'Hydro-Jetting',
      'Camera Inspection',
    ],
  },
  {
    id: 'hot-water',
    title: 'Hot Water & Pipes',
    subtitle: 'Comfort, pressure, and pipe problems solved right.',
    links: [
      'Water Heater Repair',
      'New Water Heaters',
      'Tankless Installation',
      'High Water Pressure',
      'Burst Pipe',
      'Gas Leaks',
    ],
  },
  {
    id: 'pumps',
    title: 'Pumps & Water Quality',
    subtitle: 'Pump protection and clean water where it matters.',
    links: [
      'Sump Pumps',
      'Battery Backups',
      'New Sump Systems',
      'Water Quality',
      'Water Softeners',
      'Drinking Water',
    ],
  },
];

export const GUARANTEE_COLUMNS = [
  {
    title: 'Quality & Reliability',
    items: [
      'Lifetime Workmanship Guarantee',
      'Licensed & Insured',
      'Background-Checked Pros',
      'Satisfaction Guarantee',
    ],
  },
  {
    title: 'Convenience & Schedule',
    items: [
      '30-Minute Call Ahead',
      'Same-Day Service',
      'Easy Online Booking',
      'Convenient Scheduling',
    ],
  },
  {
    title: 'Pricing & Financing',
    items: [
      'Upfront Pricing',
      'Flexible Financing',
      'Customer Savings',
      'Deals & Promotions',
    ],
  },
  {
    title: 'Experience & Support',
    items: [
      'Clear Communication',
      'Custom Options',
      'Customer Education',
      'Loyalty Programs',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: 'Step 1',
    title: 'Connect — “Yes, I can help with that.”',
    description:
      'It starts with a real person — not a call menu. Our office team listens to your concerns, answers your questions, and dispatches the right tradesman for your home with live text updates.',
  },
  {
    step: 'Step 2',
    title: 'Arrive — Diagnose with Care.',
    description:
      'Your tradesman arrives on time, in uniform, and ready to help. We listen before we fix. Every visit starts with a careful inspection and a clear explanation of what is happening.',
  },
  {
    step: 'Step 3',
    title: 'Fix It Today or Replace It Tomorrow.',
    description:
      'Our service model is built around one-trip repairs and one-day installs. If we can fix it today, we will. For larger projects, we schedule the install quickly with our dedicated crew.',
  },
  {
    step: 'Step 4',
    title: 'Protect — Home Assurance Plan.',
    description:
      'Protect the most important system in your home with tradesmen you can trust. Our protection plan includes annual inspections, guaranteed workmanship, and long-term warranty protection.',
  },
];

export const REVIEWS = [
  {
    quote:
      'Really great work. The technician patiently explained how to operate my new system and did a thorough cleanup before leaving. You can tell they take genuine pride in their craft.',
    author: 'Karen M.',
    location: 'Local Homeowner',
    service: 'Water Heater Upgrade',
  },
  {
    quote:
      'Great job by the team at Demo Plumbing Company. I always have a great experience working with this company — on-time arrival, transparent pricing, and zero sales pressure.',
    author: 'David R.',
    location: 'Verified Google Review',
    service: 'Main Drain Clearing',
  },
  {
    quote:
      'Excellent experience from start to finish. The technician was prompt, courteous, and professional, walked me through clear repair options, and completed the job in one visit.',
    author: 'Michelle T.',
    location: 'Local Homeowner',
    service: 'Kitchen Sink & Disposal',
  },
  {
    quote:
      'Plumbing issues can be stressful, but the plumber took the time to listen, diagnosed the hidden leak quickly, and turned a bad situation into a smooth, worry-free afternoon.',
    author: 'Robert H.',
    location: 'Verified Google Review',
    service: 'Leak Detection & Repair',
  },
  {
    quote:
      'We have never had a bad experience. They give honest recommendations and stand behind every repair. Easily the most dependable plumbing company we have ever called.',
    author: 'Sandra P.',
    location: 'Home Assurance Member',
    service: 'Sump Pump Replacement',
  },
  {
    quote:
      'Another emergency popped up on a weekend, and their team came through again. Friendly office staff, text alerts before arrival, and workmanship that lasts.',
    author: 'Thomas B.',
    location: 'Local Homeowner',
    service: 'Emergency Pipe Repair',
  },
];

export const PROTECTION_BENEFITS = [
  {
    title: 'Priority Service',
    detail: 'Skip the wait. Members move to the front of the line every time.',
  },
  {
    title: 'Instant Savings',
    detail: 'Get 10% off plumbing repairs and replacements automatically.',
  },
  {
    title: 'Annual Plumbing Checkup',
    detail: 'We inspect shut-offs, fixtures, and pressure to catch problems early.',
  },
  {
    title: 'Extended Protection',
    detail: 'Enjoy 2-year fixture warranties — 4 years for Elite Members.',
  },
  {
    title: 'Lifetime Guarantees',
    detail: 'Workmanship member repairs are backed for life with yearly inspections.',
  },
  {
    title: 'No Contracts',
    detail: 'Cancel anytime. No hidden fees. Just honest plumbing care.',
  },
];

export const FINANCING_PARTNERS = [
  'GreenSky',
  'Service Finance',
  'GoodLeap',
  'Local Utility Plans',
];

export const FAQ_ITEMS = [
  {
    question: 'Is your company licensed and insured, and are your plumbers vetted and trained?',
    answer:
      'Yes. Demo Plumbing Company is fully licensed, bonded, and insured. Every member of our team is background-checked, drug screened, and professionally trained before working in customers’ homes. Our technicians complete our internal training program before ever stepping onto a service call.',
  },
  {
    question: 'How much do you charge to come to my house?',
    answer:
      'For homeowners, the standard charge to have a certified tradesman visit your home is $69. This includes a full onsite diagnostic evaluation, clear explanation of what is causing the issue, and upfront flat-rate options before any work begins.',
  },
  {
    question: 'Do you charge by the hour?',
    answer:
      'No. We do not charge by the hour. Instead, we use upfront flat-rate pricing. After the evaluation, your tradesman presents clear repair options with a fixed price for each solution. Whether the repair takes one hour or several hours, the price stays the same — no ticking clock.',
  },
  {
    question: 'I noticed you are plumbing only. Do you handle other services too?',
    answer:
      'That is correct. We are plumbing only, and that is very intentional. We believe in being excellent at one thing instead of average at many. When you call us, you get dedicated piping and drain specialists focused entirely on solving plumbing problems.',
  },
  {
    question: 'How much will it cost to fix my plumbing? I just need a ballpark.',
    answer:
      'Every home and piping layout is a little different, so giving an accurate quote over the phone without seeing the issue can lead to surprises. After our $69 onsite assessment, you receive exact written options ranging from essential repairs to long-term upgrades — and you always approve the price first.',
  },
  {
    question: 'Can you fix my plumbing issue the same day?',
    answer:
      'In most cases, yes. Our service vans are fully stocked with the most common parts and fixtures so we can complete one-trip repairs the very same day upon your approval. For larger installations like whole-home repiping or sewer line replacements, we schedule promptly with our dedicated install crew.',
  },
];

export const SERVICE_OFFERS = [
  {
    id: 'assessment-69',
    badge: 'Everyday Offer',
    title: 'Everyday $69 Plumbing Repair Assessment',
    description:
      'Designed for homeowners dealing with a plumbing issue that needs professional eyes on it. A certified tradesman thoroughly inspects the problem and walks you through clear options.',
    includes: [
      'Complete onsite visual inspection of the reported plumbing issue',
      'Water pressure check and visible shut-off valve safety review',
      'Clear, upfront flat-rate repair and replacement options in writing',
      'Honest advice with zero high-pressure sales tactics',
    ],
    code: 'Everyday Rate — Mention at Booking',
    disclaimer:
      'This assessment is for evaluation and diagnosis only and does not include completing repairs during the visit.',
    steps: '1. Reach Out  →  2. Mention Offer  →  3. Get a Plumbing Tech On-site Today',
    ctaLabel: 'Schedule My $69 Assessment',
    servicePreset: 'Plumbing Repair Assessment ($69)',
  },
  {
    id: 'second-look',
    badge: 'Complimentary',
    title: 'Free Second Look Plumbing Evaluation',
    description:
      'Planning a larger plumbing project and want added confidence before moving forward? Our team offers a complimentary second opinion evaluation on qualifying system replacements.',
    includes: [
      'Independent onsite assessment of your existing quote or scope',
      'Review of code requirements, materials, and warranty coverage',
      'Alternative repair vs. replacement comparisons when practical',
      'Flexible financing and membership savings overview',
    ],
    code: 'Complimentary Second Opinion',
    disclaimer:
      'Based on onsite observations and system conditions at the time of the visit. Applies to qualifying major repairs and replacements.',
    steps: '1. Share Your Estimate  →  2. Onsite Review  →  3. Move Forward With Confidence',
    ctaLabel: 'Request Free Second Look',
    servicePreset: 'Free Second Look Evaluation',
  },
];

export const SERVICE_AREAS = [
  'Downtown District',
  'Northside Heights',
  'Westfield Park',
  'Oakridge Estates',
  'Riverside Commons',
  'Maple Grove',
  'Brookside Village',
  'Cedar Hills',
  'Pleasant Valley',
  'Fairview Township',
  'Lakeview Shores',
  'Summit Ridge',
];

export const FOOTER_COLUMNS = [
  {
    title: 'Plumbing Services',
    links: [
      'Bathroom Plumbing',
      'Kitchen Plumbing',
      'Water Heater Service',
      'Sump Pump Service',
      'Drain Clearing',
    ],
  },
  {
    title: 'Plumbing Solutions',
    links: [
      'Sewer & Drain Solutions',
      'Repiping Solutions',
      'Water Heater Upgrades',
      'Water Quality Solutions',
      'Sump Pump Solutions',
    ],
  },
  {
    title: 'Why Choose Us?',
    links: [
      'About Demo Plumbing',
      'Our Team & Training Lab',
      'Join Our Team',
      'Community Support',
      'Real Results. Real Trust.',
    ],
  },
  {
    title: 'Homeowner Hub',
    links: [
      'Talk to Us',
      'Membership Plan',
      'Flexible Financing',
      'Brands We Trust',
      'Schedule Service',
    ],
  },
];
