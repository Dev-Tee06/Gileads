/**
 * SINGLE SOURCE OF TRUTH FOR ALL GILEADS PRICES (NGN)
 * ---------------------------------------------------
 * All amounts are in Nigerian Naira (₦).
 */

export const CURRENCY = '₦';

export function formatNaira(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
  return `${CURRENCY}${amount.toLocaleString('en-NG')}`;
}

// 1) LAUNDRY PER-ITEM PRICES (- means null / n/a)
export const LAUNDRY_ITEMS = [
  { id: 'suit', name: 'Suit', washIron: 2000, starchIron: null, ironOnly: 1000 },
  { id: 'jacket', name: 'Jacket', washIron: 1500, starchIron: null, ironOnly: 800 },
  { id: 'shirt', name: 'Shirt', washIron: 800, starchIron: 600, ironOnly: 400 },
  { id: 'trouser', name: 'Trouser', washIron: 800, starchIron: 600, ironOnly: 400 },
  { id: 'native-wear', name: 'Native Wear', washIron: 1500, starchIron: 1000, ironOnly: 500 },
  { id: 'jeans', name: 'Jeans', washIron: 800, starchIron: null, ironOnly: 400 },
  { id: 'tshirt-polo', name: 'T-Shirt/Polo', washIron: 700, starchIron: null, ironOnly: 400 },
  { id: 'skirt', name: 'Skirt', washIron: 700, starchIron: 500, ironOnly: 400 },
  { id: 'blouse', name: 'Blouse', washIron: 700, starchIron: 500, ironOnly: 400 },
  { id: 'skirt-blouse', name: 'Skirt and Blouse', washIron: 1500, starchIron: 1200, ironOnly: 600 },
  { id: 'gown', name: 'Gown', washIron: 1200, starchIron: 800, ironOnly: 500 },
  { id: 'agbada', name: 'Agbada', washIron: 2500, starchIron: 1800, ironOnly: 1200 },
  { id: 'iro-buba', name: 'Iro and Buba', washIron: 1800, starchIron: 1200, ironOnly: 600 },
  { id: 'bed-sheet', name: 'Bed Sheet', washIron: 1500, starchIron: null, ironOnly: 600 },
  { id: 'towel', name: 'Towel', washIron: 1500, starchIron: null, ironOnly: 600 },
  { id: 'bubu', name: 'Bubu', washIron: 1500, starchIron: 1200, ironOnly: 600 },
  { id: 'wedding-gown', name: 'Wedding Gown', washIron: 4000, starchIron: null, ironOnly: 2500 },
  { id: 'tie', name: 'Tie', washIron: 500, starchIron: null, ironOnly: 300 },
  { id: 'curtain', name: 'Curtain', washIron: 2000, starchIron: null, ironOnly: 1000 },
  { id: 'duvet', name: 'Duvet', washIron: 3500, starchIron: null, ironOnly: null },
];

export const LAUNDRY_SERVICE_TYPES = [
  { key: 'washIron', label: 'Wash + Iron' },
  { key: 'starchIron', label: 'Starch + Iron' },
  { key: 'ironOnly', label: 'Iron Only' },
];

// 2) HOME CLEANING STARTING PRICES (NGN)
export const HOME_CLEANING_TIERS = [
  { key: 'standard', label: 'Standard' },
  { key: 'deep', label: 'Deep' },
  { key: 'moveInOut', label: 'Move-in / Move-out' },
];

export const HOME_CLEANING_PRICES = [
  { id: 'studio', property: 'Studio', standard: 20000, deep: 35000, moveInOut: 40000 },
  { id: 'mini-flat', property: 'Mini Flat', standard: 25000, deep: 45000, moveInOut: 50000 },
  { id: '2-bedroom', property: '2 Bedroom', standard: 35000, deep: 60000, moveInOut: 65000 },
  { id: '3-bedroom', property: '3 Bedroom', standard: 45000, deep: 75000, moveInOut: 80000 },
];

export const ASSESSED_SERVICES = [
  { slug: 'office-cleaning', name: 'Offices', status: 'Quoted after assessment', route: '/services/office-cleaning' },
  { slug: 'post-construction', name: 'Post-construction', status: 'Quoted after assessment', route: '/services/post-construction' },
  { slug: 'window-and-glass', name: 'Windows', status: 'Quoted after assessment', route: '/services/window-and-glass' },
  { slug: 'upholstery-cleaning', name: 'Upholstery', status: 'Quoted after assessment', route: '/services/upholstery-cleaning' },
  { slug: 'fumigation', name: 'Fumigation', status: 'Quoted after assessment', route: '/services/fumigation' },
  { slug: 'facility-management', name: 'Facility maintenance', status: 'Quoted after assessment', route: '/services/facility-management' },
];

// 3) SUBSCRIPTION PLANS
// Cleaning (HomeCare): 1 / 2 / 4 standard visits a month
export const HOMECARE_VISIT_OPTIONS = [
  { key: 'visits1', visits: 1, label: '1 visit / month', badge: null },
  { key: 'visits2', visits: 2, label: '2 visits / month', badge: 'Saves 10%' },
  { key: 'visits4', visits: 4, label: '4 visits / month', badge: 'Saves 15%' },
];

export const HOMECARE_PRICES = [
  { id: 'studio', property: 'Studio', visits1: 20000, visits2: 36000, visits4: 68000 },
  { id: 'mini-flat', property: 'Mini Flat', visits1: 25000, visits2: 45000, visits4: 85000 },
  { id: '2-bedroom', property: '2 Bedroom', visits1: 35000, visits2: 63000, visits4: 119000 },
  { id: '3-bedroom', property: '3 Bedroom', visits1: 45000, visits2: 81000, visits4: 153000 },
];

// Laundry (Wash+Iron) — No discount claimed
export const LAUNDRY_SUBSCRIPTION_PLANS = [
  {
    id: 'laundry-10',
    name: 'Laundry 10',
    price: 10000,
    serviceType: 'Wash + Iron',
    items: ['6 shirts', '4 trousers', '1 suit'],
  },
  {
    id: 'laundry-20',
    name: 'Laundry 20',
    price: 20000,
    serviceType: 'Wash + Iron',
    items: ['10 shirts', '5 trousers', '2 suits', '2 jackets', '2 ties'],
  },
  {
    id: 'laundry-30',
    name: 'Laundry 30',
    price: 30000,
    serviceType: 'Wash + Iron',
    items: ['9 shirts', '6 trousers', '3 suits', '2 jackets', '3 bed sheets', '3 towels'],
  },
];

// Service lookup for ServiceDetailPage & HomePage
export const SERVICE_PRICING = {
  'home-cleaning': {
    id: 'home-cleaning',
    name: 'Home Cleaning',
    unit: 'Starting from (Studio Standard)',
    price: 20000,
    confirm: false,
    note: 'Final price depends on size, condition, level of dirt, scope and location.',
  },
  'office-cleaning': {
    id: 'office-cleaning',
    name: 'Office Cleaning',
    unit: 'Custom Assessment',
    price: null,
    confirm: false,
    displayText: 'Quoted after assessment',
    note: 'Pricing depends on floor area and frequency.',
  },
  'post-construction': {
    id: 'post-construction',
    name: 'Post-Construction Cleaning',
    unit: 'Custom Assessment',
    price: null,
    confirm: false,
    displayText: 'Quoted after assessment',
    note: 'Assessed after site inspection in Lagos.',
  },
  'upholstery-cleaning': {
    id: 'upholstery-cleaning',
    name: 'Upholstery Cleaning',
    unit: 'Custom Assessment',
    price: null,
    confirm: false,
    displayText: 'Quoted after assessment',
    note: 'Pricing depends on fabric type and number of pieces.',
  },
  'window-and-glass': {
    id: 'window-and-glass',
    name: 'Window & Glass Cleaning',
    unit: 'Custom Assessment',
    price: null,
    confirm: false,
    displayText: 'Quoted after assessment',
    note: 'Pricing depends on pane count and elevation.',
  },
  fumigation: {
    id: 'fumigation',
    name: 'Fumigation & Pest Control',
    unit: 'Custom Assessment',
    price: null,
    confirm: false,
    displayText: 'Quoted after assessment',
    note: 'Pricing depends on property size and target pests.',
  },
  'facility-management': {
    id: 'facility-management',
    name: 'Facility Cleaning',
    unit: 'Custom Assessment',
    price: null,
    confirm: false,
    displayText: 'Quoted after assessment',
    note: 'Custom schedule for lobbies, estates, and commercial buildings.',
  },
  'industrial-cleaning': {
    id: 'industrial-cleaning',
    name: 'Industrial Cleaning',
    unit: 'Waitlist',
    price: null,
    confirm: false,
    displayText: 'Waitlist / Quoted after assessment',
    note: 'Currently onboarding via the Industrial Waiting List.',
  },
};
