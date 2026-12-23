export const BRAND = {
  name: 'Gileads Cleaning Services',
  shortName: 'Gileads',
  city: 'Lagos, Nigeria',
  tagline: 'Precision cleaning and garment care across Lagos.',
  // [CONFIRM] Items below are hidden in the UI when confirm: true
  contact: {
    phone: { value: import.meta.env.VITE_PHONE_NUMBER || '', confirm: !import.meta.env.VITE_PHONE_NUMBER, label: 'Business Phone Number' },
    whatsapp: { value: import.meta.env.VITE_WHATSAPP_NUMBER || '', confirm: !import.meta.env.VITE_WHATSAPP_NUMBER, label: 'WhatsApp Business Number' },
    email: { value: import.meta.env.VITE_BUSINESS_EMAIL || '', confirm: !import.meta.env.VITE_BUSINESS_EMAIL, label: 'Official Contact Email' },
    hours: { value: '', confirm: true, label: 'Operating Hours' },
    address: { value: '', confirm: true, label: 'Lagos Office Street Address' },
  },
  // [CONFIRM] Hidden sections that must not be invented
  hiddenSections: {
    testimonials: { confirm: true, label: 'Client Testimonials' },
    safetyClaims: { confirm: true, label: 'Safety & Eco-Certification Claims' },
    policies: { confirm: true, label: 'Cancellation, Refund & Privacy Policies' },
  },
};

export const SERVICES = [
  {
    slug: 'home-cleaning',
    number: '01',
    title: 'Home Cleaning',
    shortDesc: 'Detailed interior upkeep for apartments, duplexes, and residences across Lagos.',
    route: '/services/home-cleaning',
    sceneKey: 'home',
    deliverables: [
      'Living rooms, bedrooms, and hallway dusting and mopping',
      'Kitchen countertops, sinks, and exterior appliance wipe-down',
      'Bathroom tiles, mirrors, and sanitary fixture detailing',
    ],
  },
  {
    slug: 'office-cleaning',
    number: '02',
    title: 'Office Cleaning',
    shortDesc: 'Consistent workspace care for corporate floors, studios, and commercial suites.',
    route: '/services/office-cleaning',
    sceneKey: 'office',
    deliverables: [
      'Workstations, desks, and shared meeting tables',
      'Glass partitions, reception areas, and breakrooms',
      'Restroom restocking checks and floor maintenance',
    ],
  },
  {
    slug: 'post-construction',
    number: '03',
    title: 'Post-Construction Cleaning',
    shortDesc: 'Thorough debris, dust, and residue removal after builds or renovations.',
    route: '/services/post-construction',
    sceneKey: 'post-construction',
    deliverables: [
      'Fine cement dust removal from walls, ledges, and fixtures',
      'Paint-spot and adhesive residue clearing on floors and frames',
      'Final polish ahead of handover or move-in',
    ],
  },
  {
    slug: 'upholstery-cleaning',
    number: '04',
    title: 'Upholstery Cleaning',
    shortDesc: 'Targeted fabric brushing and stain treatment for sofas, armchairs, and ottomans.',
    route: '/services/upholstery-cleaning',
    sceneKey: 'upholstery',
    deliverables: [
      'Deep vacuuming of cushions, seams, and armrests',
      'Gentle agitation brushing for surface stains and dust',
      'Fabric-conscious drying and grooming',
    ],
  },
  {
    slug: 'window-and-glass',
    number: '05',
    title: 'Window & Glass Cleaning',
    shortDesc: 'Streak-free squeegee detailing for residential and commercial glazing.',
    route: '/services/window-and-glass',
    sceneKey: 'window-and-glass',
    deliverables: [
      'Interior and accessible exterior glass panes',
      'Track, sill, and frame wipe-down',
      'Streak-free squeegee finish on doors and balustrades',
    ],
  },
  {
    slug: 'fumigation',
    number: '06',
    title: 'Fumigation & Pest Control',
    shortDesc: 'Targeted treatment for crawling and flying pests in homes and commercial spaces.',
    route: '/services/fumigation',
    sceneKey: 'fumigation',
    deliverables: [
      'Perimeter, skirting, and entry-point treatment',
      'Kitchen, store, and utility area application',
      'Follow-up inspection guidance',
    ],
  },
  {
    slug: 'facility-management',
    number: '07',
    title: 'Facility Cleaning',
    shortDesc: 'Ongoing janitorial routines for lobbies, lift corridors, and multi-tenant buildings.',
    route: '/services/facility-management',
    sceneKey: 'facility',
    deliverables: [
      'Lobby, lift door, and common corridor upkeep',
      'High-traffic floor care with wet-floor signage',
      'Scheduled daily or weekly porter coverage',
    ],
  },
  {
    slug: 'industrial-cleaning',
    number: '08',
    title: 'Industrial Cleaning',
    shortDesc: 'Heavy-duty plant, warehouse, and tank cleaning — open via our waiting list.',
    route: '/services/industrial-cleaning',
    sceneKey: 'industrial',
    isWaitlist: true,
    deliverables: [
      'Factory floor, conveyor zone, and bay degreasing',
      'Storage tank exterior and utility area cleaning',
      'Scheduled downtime coordination for Lagos facilities',
    ],
  },
];

export const LAUNDRY_SERVICE = {
  slug: 'laundry',
  title: 'Laundry & Garment Care',
  shortDesc: 'Scheduled pickup, washing, steam pressing, and delivery across Lagos.',
  route: '/laundry',
  sceneKey: 'laundry',
};

export const HEALTH_STATS = [
  {
    id: 'epa-iaq',
    stat: '2–5×',
    label: 'Higher Indoor Pollutants',
    summary:
      'Studies cited by the U.S. EPA show indoor concentrations of several organic pollutants average 2 to 5 times higher than outdoor levels.',
    sourceName: 'U.S. Environmental Protection Agency (EPA)',
    sourceUrl: 'https://www.epa.gov/indoor-air-quality-iaq/inside-story-guide-indoor-air-quality',
  },
  {
    id: 'epa-time',
    stat: '90%',
    label: 'Of Time Spent Indoors',
    summary:
      'The EPA notes people spend roughly 90% of their time indoors, making regular dust and surface control essential to indoor air quality.',
    sourceName: 'U.S. Environmental Protection Agency (EPA)',
    sourceUrl: 'https://www.epa.gov/indoor-air-quality-iaq/inside-story-guide-indoor-air-quality',
  },
  {
    id: 'who-hap',
    stat: '3.2M',
    label: 'Annual Deaths Linked to Household Air Pollution',
    summary:
      'The World Health Organization estimates household air pollution contributes to 3.2 million premature deaths globally each year.',
    sourceName: 'World Health Organization (WHO)',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health',
  },
  {
    id: 'cdc-surfaces',
    stat: '20s+',
    label: 'Hand Hygiene & High-Touch Surface Care',
    summary:
      'The CDC recommends pairing 20+ second handwashing with routine detergent cleaning and disinfection of high-touch surfaces to lower infection spread.',
    sourceName: 'Centers for Disease Control and Prevention (CDC)',
    sourceUrl: 'https://www.cdc.gov/clean-hands/about/index.html',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Select Your Service',
    desc: 'Choose from our eight specialized cleaning services or a scheduled laundry care plan.',
  },
  {
    step: '02',
    title: 'Confirm Scope & Schedule',
    desc: 'Submit your Lagos location, preferred date, and space details through our booking form.',
  },
  {
    step: '03',
    title: 'Uniformed Team Arrival',
    desc: 'Our uniformed Gileads crew arrives equipped for your exact surface and room requirements.',
  },
  {
    step: '04',
    title: 'Walkthrough & Handover',
    desc: 'We review every cleaned zone with you before signing off on the completed space.',
  },
];

export const CONFIRM_ITEMS = [
  '[CONFIRM] Exact NGN starting prices for all 8 cleaning services (src/data/pricing.js)',
  '[CONFIRM] Exact NGN prices for the 3 Laundry Subscription plans (src/data/pricing.js)',
  '[CONFIRM] Official Lagos phone number & WhatsApp Business number (VITE_PHONE_NUMBER / VITE_WHATSAPP_NUMBER)',
  '[CONFIRM] Official business email address (VITE_BUSINESS_EMAIL)',
  '[CONFIRM] Operating hours & Lagos office street address',
  '[CONFIRM] Client testimonials (if you want a testimonials section added later)',
  '[CONFIRM] Specific safety / eco-certification claims (none invented)',
  '[CONFIRM] Cancellation, refund, and privacy policies',
];
