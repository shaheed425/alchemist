export const GALLERY_CATEGORIES = [
  'All',
  'Foundation Activities',
  'Training Programmes',
  'Yoga Sessions',
  'Community Wellness',
  'Medicinal Gardens',
  'Agroforestry',
  'Workshops and Events',
];

/**
 * Approved Foundation media items.
 * Replace `mediaUrl` with verified Foundation photographs or videos stored in `public/media/`.
 * Stock photographs must NOT be represented as actual foundation activities.
 */
export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Foundation Heritage & Emblem',
    category: 'Foundation Activities',
    type: 'image',
    mediaUrl: '/logo.webp',
    caption: 'Academy of Alchemists Foundation — Thrissur, Kerala',
    isPlaceholder: false,
  },
  {
    id: 'gal-2',
    title: 'Traditional Knowledge Study Circle',
    category: 'Training Programmes',
    type: 'placeholder',
    mediaUrl: '',
    caption: 'Awaiting approved Foundation training photographs.',
    isPlaceholder: true,
  },
  {
    id: 'gal-3',
    title: 'Guided Yoga Practice',
    category: 'Yoga Sessions',
    type: 'placeholder',
    mediaUrl: '',
    caption: 'Awaiting approved Foundation Yoga session photographs.',
    isPlaceholder: true,
  },
  {
    id: 'gal-4',
    title: 'Community Wellness Outreach',
    category: 'Community Wellness',
    type: 'placeholder',
    mediaUrl: '',
    caption: 'Awaiting approved community wellness photographs.',
    isPlaceholder: true,
  },
  {
    id: 'gal-5',
    title: 'Poshan Vatika & Medicinal Flora',
    category: 'Medicinal Gardens',
    type: 'placeholder',
    mediaUrl: '',
    caption: 'Awaiting approved medicinal garden photographs.',
    isPlaceholder: true,
  },
  {
    id: 'gal-6',
    title: 'Sustainable Agroforestry Plots',
    category: 'Agroforestry',
    type: 'placeholder',
    mediaUrl: '',
    caption: 'Awaiting approved agroforestry photographs.',
    isPlaceholder: true,
  },
  {
    id: 'gal-7',
    title: 'Seminars & Knowledge Exchange',
    category: 'Workshops and Events',
    type: 'placeholder',
    mediaUrl: '',
    caption: 'Awaiting approved workshop photographs or videos.',
    isPlaceholder: true,
  },
];

