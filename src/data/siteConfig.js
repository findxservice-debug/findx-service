// ============================================================================
// FindX Site Configuration
// Edit brand text, order statistics, contact details, and social URLs below.
// ============================================================================

export const siteConfig = {
  brand: {
    name: 'FindX',
    taglineSinhala: 'ඔයා වෙනුවෙන් අපි හොයනවා.',
    shortDescription:
      'Personal search service in Sri Lanka for vehicles, houses, land, and electronics.',
    country: 'Sri Lanka',
    currency: 'LKR',
    copyrightYear: new Date().getFullYear(),
  },

  navigation: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'package', label: 'Package', href: '#package' },
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'contact', label: 'Contact Us', href: '#contact' },
  ],

  hero: {
    heading: "FIND WHAT YOU NEED. WE'LL FIND IT FOR YOU.",
    description:
      'Looking for a vehicle, house, land or electronics? Tell us your budget and requirements. FindX will search, contact advertisers and send you organized options.',
    backgroundImage: './images/hero-office.jpg',
    primaryCta: {
      label: 'Explore Packages',
      href: '#package',
    },
    secondaryCta: {
      label: 'Contact Us',
      href: '#contact',
    },
  },

  process: {
    heading: 'How It Works',
    steps: [
      { step: '01', title: 'Share Requirements', description: 'Budget, location & condition' },
      { step: '02', title: 'Search Listings', description: 'Scan recent Sri Lankan ads' },
      { step: '03', title: 'Contact Sellers', description: 'Verify details directly' },
      { step: '04', title: 'Organize Options', description: 'Clean shortlist comparison' },
      { step: '05', title: 'Send to You', description: 'Delivered via WhatsApp' },
    ],
  },

  // --------------------------------------------------------------------------
  // Customer Orders / Projects Statistics
  // Rule: Total Orders = Completed + Pending
  // --------------------------------------------------------------------------
  ordersStats: {
    heading: 'Our Projects & Orders',
    description:
      'Every project at FindX is a customer search order — helping buyers across Sri Lanka find vehicles, houses, land, and electronics without endless scrolling and cold calls.',
    completed: 18,
    pending: 7,
    showPlusOnTotal: true,
    get total() {
      return this.completed + this.pending;
    },
  },

  about: {
    heading: 'ABOUT FINDX',
    description:
      'FindX was created to make finding the right vehicle, property, land or electronics easier. Instead of spending hours searching through advertisements and contacting sellers, customers can share their requirements with us. We search, collect details and organize suitable options for them.',
    mission: {
      label: 'Our Mission',
      text: 'Save buyers across Sri Lanka time and effort by filtering recent listings, speaking directly with advertisers, and delivering clear options matched to their budget.',
    },
    vision: {
      label: 'Our Vision',
      text: 'Be Sri Lanka’s most reliable personal search partner for vehicles, property, land, and electronics.',
    },
  },

  contact: {
    heading: 'LET US FIND IT FOR YOU.',
    supportingText: "Tell us what you're looking for. We'll help you find suitable options.",
    defaultWhatsAppMessage:
      'Hello FindX! I would like help finding an item. Please share how we can get started.',
    email: 'contact@findx.lk',
    location: 'Sri Lanka',
    socials: [
      { id: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
      { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
      { id: 'tiktok', label: 'TikTok', href: 'https://tiktok.com' },
    ],
  },
};
