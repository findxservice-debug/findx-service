// ============================================================================
// FindX Contact Numbers & Team Profiles Configuration
// ============================================================================

export const findxContactNumbers = {
  numberA: {
    id: 'number-a',
    label: 'FindX Line 01',
    display: '076 396 0436',
  },
  numberB: {
    id: 'number-b',
    label: 'FindX Line 02',
    display: '077 490 2168',
  },
};

export const profilesSectionMeta = {
  heading: 'CHOOSE WHO YOU WANT TO CONTACT',
  subheading:
    'Select a FindX coordinator below to open WhatsApp with your selected package details already filled in.',
};

export const profiles = [
  {
    id: 'profile-01',
    slotLabel: 'Profile 01',
    fullName: 'FindX Coordinator 01',
    role: 'Founder · Search & Seller Verification',
    bio: 'Handles advertisement scanning, direct advertiser calls, and vehicle/electronics shortlists.',
    photoUrl: './images/profile-1.jpg',
    initials: 'F1',
    whatsappNumber: findxContactNumbers.numberA.display,
    whatsappLabel: 'Chat on WhatsApp',
  },
  {
    id: 'profile-02',
    slotLabel: 'Profile 02',
    fullName: 'FindX Coordinator 02',
    role: 'Co-Founder · Client Support & Operations',
    bio: 'Manages requirement intake, property/land filtering, and organized option delivery.',
    photoUrl: './images/profile-2.jpg',
    initials: 'F2',
    whatsappNumber: findxContactNumbers.numberB.display,
    whatsappLabel: 'Chat on WhatsApp',
  },
];
