// ============================================================================
// FindX Packages Configuration
// Edit package names, prices (in LKR), descriptions, and features below.
// ============================================================================

export const packageSectionMeta = {
  heading: 'CHOOSE YOUR PACKAGE',
  supportingText:
    "Choose the package that suits your requirements. We'll help you find what you're looking for.",
  startingPriceBadge: 'Starting from LKR 500',
};

export const packages = [
  {
    id: 'package-01',
    code: '01',
    name: 'Basic Search',
    subtitle: 'Package 01 · Entry Search',
    priceAmount: 500,
    priceDisplay: 'LKR 500',
    highlighted: false,
    shortDescription:
      'Focused single-item search tailored to your budget, location, and preferred condition.',
    features: [
      'Single category search (Vehicle, House, Land, or Electronics)',
      'Scan recent Sri Lankan advertisements',
      'Direct calls to up to 5 advertisers',
      'Organized options list sent via WhatsApp',
    ],
    idealFor: 'Quick single-item searches on a starter budget',
  },
  {
    id: 'package-02',
    code: '02',
    name: 'Standard Search',
    subtitle: 'Package 02 · Expanded Reach',
    priceAmount: 1000,
    priceDisplay: 'LKR 1,000',
    highlighted: true,
    highlightLabel: 'Recommended',
    shortDescription:
      'Wider search coverage with detailed seller follow-ups and a structured comparison.',
    features: [
      'Expanded multi-source advertisement search',
      'Direct calls to up to 10 advertisers',
      'Seller condition, pricing & availability checks',
      'Structured comparison shortlist via WhatsApp',
    ],
    idealFor: 'Buyers comparing multiple verified options side by side',
  },
  {
    id: 'package-03',
    code: '03',
    name: 'Priority Search',
    subtitle: 'Package 03 · Fast Turnaround',
    priceAmount: 2000,
    priceDisplay: 'LKR 2,000',
    highlighted: false,
    shortDescription:
      'Priority search across multiple districts with two rounds of curated seller updates.',
    features: [
      'Priority same-day search initiation',
      'Direct calls to up to 20 advertisers',
      'Multi-district filtering & price verification',
      'Two curated shortlist rounds delivered',
    ],
    idealFor: 'Urgent vehicle, property, or high-value electronics searches',
  },
  {
    id: 'package-04',
    code: '04',
    name: 'Complete Concierge',
    subtitle: 'Package 04 · Full Support',
    priceAmount: 3500,
    priceDisplay: 'LKR 3,500',
    highlighted: false,
    shortDescription:
      'Dedicated end-to-end sourcing and continuous advertiser follow-ups until shortlisted.',
    features: [
      'Dedicated FindX search coordinator',
      'Comprehensive island-wide advertisement outreach',
      'Detailed seller Q&A & inspection readiness notes',
      'Ongoing shortlist updates until you decide',
    ],
    idealFor: 'High-ticket vehicles, land parcels, and residential properties',
  },
];

export function getPackageById(packageId) {
  if (!packageId) return null;
  return packages.find((pkg) => pkg.id === packageId) || null;
}
