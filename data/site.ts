export type ThemeId = 'indigo' | 'ocean' | 'forest' | 'sunset' | 'midnight';

export type ThemeOption = {
  id: ThemeId;
  name: string;
  description: string;
  brand: string[];
  preview: string;
};

/** Names, descriptions and colours mirror Services/ThemeService.cs exactly. */
export const themes: ThemeOption[] = [
  {
    id: 'indigo',
    name: 'Indigo',
    description: 'Calm and focused',
    brand: ['#4F46E5', '#7C3AED', '#D946EF'],
    preview: '/screens/07-dashboard-indigo.png',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    description: 'Bright and refreshing',
    brand: ['#0284C7', '#0EA5E9', '#06B6D4'],
    preview: '/screens/29-settings-ocean.png',
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'Grounded and natural',
    brand: ['#047857', '#059669', '#14B8A6'],
    preview: '/screens/30-settings-forest.png',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    description: 'Warm and welcoming',
    brand: ['#E11D48', '#F43F5E', '#F59E0B'],
    preview: '/screens/31-settings-sunset.png',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Easy on the eyes at night',
    brand: ['#0B1120', '#151D2E', '#818CF8', '#22D3EE'],
    preview: '/screens/19-dashboard-midnight.png',
  },
];

export type Plan = {
  name: string;
  price: string;
  numericPrice: number;
  limits: string[];
  features: string[];
  popular?: boolean;
  tagline: string;
};

/** Prices and inclusions mirror Models/PlanDefinition.cs exactly. */
export const plans: Plan[] = [
  {
    name: 'Starter',
    price: 'UGX 60,000',
    numericPrice: 60000,
    limits: ['1 business', '3 branches/business', '500 products/branch'],
    features: ['24/7 chat support', 'Sales & expense tracking'],
    tagline: 'For new shops getting started',
  },
  {
    name: 'Business',
    price: 'UGX 120,000',
    numericPrice: 120000,
    limits: ['3 businesses', '5 branches/business', '1,000 products/branch'],
    features: ['24/7 chat support', 'Sales & expense tracking', 'Advanced reports'],
    popular: true,
    tagline: 'For growing businesses',
  },
  {
    name: 'Enterprise',
    price: 'UGX 250,000',
    numericPrice: 250000,
    limits: ['5 businesses', '10 branches/business', '2,000 products/branch'],
    features: ['Sales & expense tracking', 'Business news & tips', 'Priority support'],
    tagline: 'For established businesses',
  },
];

export type GalleryGroup =
  | 'Home'
  | 'Sales'
  | 'Customers'
  | 'Store'
  | 'Settings & themes'
  | 'Plans & businesses';

export const galleryGroups: GalleryGroup[] = [
  'Home',
  'Sales',
  'Customers',
  'Store',
  'Settings & themes',
  'Plans & businesses',
];

export type Screenshot = {
  file: string;
  group: GalleryGroup;
  caption: string;
  alt: string;
};

/** Captions are adapted from screens/README.md; all 1080 x 2424 PNGs. */
export const screenshots: Screenshot[] = [
  {
    file: '00-app-launcher.png',
    group: 'Home',
    caption: 'App launcher',
    alt: 'Tundalo app icon in the Android launcher before opening the app.',
  },
  {
    file: '01-loading.png',
    group: 'Home',
    caption: 'Opening Tundalo',
    alt: 'Early startup frame while the Android window and splash screen settle.',
  },
  {
    file: '02-startup-transition.png',
    group: 'Home',
    caption: 'Warming up',
    alt: 'Transition frame before the Tundalo dashboard is ready.',
  },
  {
    file: '03-dashboard-ready-midnight.png',
    group: 'Home',
    caption: 'Dashboard in Midnight',
    alt: 'Dashboard after a fresh launch with the saved Midnight theme restored.',
  },
  {
    file: '04-onboarding-profile.png',
    group: 'Home',
    caption: 'Your profile',
    alt: 'First-run profile setup step in Tundalo.',
  },
  {
    file: '05-onboarding-business-email.png',
    group: 'Home',
    caption: 'Business details',
    alt: 'First-run business details step, including the required receipt email.',
  },
  {
    file: '06-onboarding-defaults.png',
    group: 'Home',
    caption: 'Sale defaults',
    alt: 'Receipt and sample-data defaults step during first-run setup.',
  },
  {
    file: '07-dashboard-indigo.png',
    group: 'Home',
    caption: 'Dashboard in Indigo',
    alt: 'Tundalo dashboard with the default Indigo theme and sample data.',
  },
  {
    file: '19-dashboard-midnight.png',
    group: 'Home',
    caption: 'Dashboard after theming',
    alt: 'Midnight theme applied to the Tundalo dashboard.',
  },
  {
    file: '08-sales-list.png',
    group: 'Sales',
    caption: 'Sales list',
    alt: 'Sales list with status filters in Tundalo.',
  },
  {
    file: '09-receipt-preview.png',
    group: 'Sales',
    caption: 'Receipt preview',
    alt: 'Receipt preview with export and edit actions.',
  },
  {
    file: '10-sale-editor.png',
    group: 'Sales',
    caption: 'Sale editor',
    alt: 'Sale editor showing the customer and line items.',
  },
  {
    file: '27-receipt-email-error.png',
    group: 'Sales',
    caption: 'No mail app installed',
    alt: 'Graceful message shown when the emulator has no mail app installed.',
  },
  {
    file: '11-customers.png',
    group: 'Customers',
    caption: 'Customers',
    alt: 'Customer list and summary in Tundalo.',
  },
  {
    file: '12-customer-detail.png',
    group: 'Customers',
    caption: 'Customer profile',
    alt: 'Customer profile with contact details and sale history.',
  },
  {
    file: '13-customer-editor.png',
    group: 'Customers',
    caption: 'Customer editor',
    alt: 'Customer editor screen in Tundalo.',
  },
  {
    file: '14-store-products.png',
    group: 'Store',
    caption: 'Store inventory',
    alt: 'Store inventory and stock summary in Tundalo.',
  },
  {
    file: '15-product-detail.png',
    group: 'Store',
    caption: 'Product details',
    alt: 'Product detail screen with pricing and stock information.',
  },
  {
    file: '16-product-editor.png',
    group: 'Store',
    caption: 'Product editor',
    alt: 'Product editor with variants and pricing.',
  },
  {
    file: '17-settings-appearance.png',
    group: 'Settings & themes',
    caption: 'Appearance settings',
    alt: 'Settings screen with all five selectable themes.',
  },
  {
    file: '18-settings-midnight.png',
    group: 'Settings & themes',
    caption: 'Midnight applied',
    alt: 'Midnight theme applied instantly in Settings.',
  },
  {
    file: '26-profile.png',
    group: 'Settings & themes',
    caption: 'Profile editor',
    alt: 'Personal profile editor in Tundalo.',
  },
  {
    file: '29-settings-ocean.png',
    group: 'Settings & themes',
    caption: 'Ocean theme',
    alt: 'Settings screen showing the Ocean theme.',
  },
  {
    file: '30-settings-forest.png',
    group: 'Settings & themes',
    caption: 'Forest theme',
    alt: 'Settings screen showing the Forest theme.',
  },
  {
    file: '31-settings-sunset.png',
    group: 'Settings & themes',
    caption: 'Sunset theme',
    alt: 'Settings screen showing the Sunset theme.',
  },
  {
    file: '32-settings-indigo-final.png',
    group: 'Settings & themes',
    caption: 'Indigo restored',
    alt: 'Settings screen with the Indigo theme restored as the final state.',
  },
  {
    file: '20-settings-plans-data.png',
    group: 'Plans & businesses',
    caption: 'Settings overview',
    alt: 'Settings screen with subscription, data and About cards.',
  },
  {
    file: '21-businesses-branches.png',
    group: 'Plans & businesses',
    caption: 'Usage and quotas',
    alt: 'Businesses and branches usage with quota progress in Tundalo.',
  },
  {
    file: '22-add-branch-dialog.png',
    group: 'Plans & businesses',
    caption: 'Add a branch',
    alt: 'Branch creation dialog in Tundalo.',
  },
  {
    file: '23-branch-added.png',
    group: 'Plans & businesses',
    caption: 'Branch added',
    alt: 'New branch added to the selected business.',
  },
  {
    file: '24-subscription-current-plan.png',
    group: 'Plans & businesses',
    caption: 'Current plan',
    alt: 'Current plan and usage on the subscription screen.',
  },
  {
    file: '25-subscription-plan-options.png',
    group: 'Plans & businesses',
    caption: 'Plan options',
    alt: 'Starter, Business and Enterprise plan cards in Tundalo.',
  },
  {
    file: '28-plan-gate.png',
    group: 'Plans & businesses',
    caption: 'Plan gate',
    alt: 'Business-plan gate shown for advanced reports.',
  },
];

export const downloadPath = '/downloads/Tundalo-v1.4.apk';

/** Replace after hosting. Used for canonical URLs, the sitemap and social previews. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://example.com';

/** Placeholder until the real support address is available. */
export const supportEmail = 'support@example.com';

export const apkDetails = {
  version: '1.4',
  size: '43.69 MB',
  bytes: '45,817,302 bytes',
  sha256: 'AF8F8205A9AD1F33FB316D8821F2FBDD3B8088D65A26B73F9E76272123482ACD',
  notes: [
    'Five selectable themes: Indigo, Ocean, Forest, Sunset and Midnight.',
    'Polished dashboard, sales, customer and settings screens.',
  ],
};

export const faqs = [
  {
    question: 'Does Tundalo need internet to work?',
    answer:
      'No. Tundalo is offline-first. You can add customers, products and sales at the shop without a connection, and everything is saved on the device.',
  },
  {
    question: 'Where is my business data stored?',
    answer:
      'All records stay on your Android device. Tundalo does not send your business records to a server.',
  },
  {
    question: 'How do I send a receipt?',
    answer:
      'Tundalo creates a PDF receipt. Open it in your phone’s email app with the PDF attached, or share it to WhatsApp. Your configured business email is copied on email receipts and mentioned in the receipt body. You send it from your own apps.',
  },
  {
    question: 'Can I switch plans in the app?',
    answer:
      'Yes. You can switch between Starter, Business and Enterprise in the app. Quotas apply to new records on the device.',
  },
  {
    question: 'Which Android versions are supported?',
    answer:
      'The signed APK supports Android 7.0 (API 24) and newer, including 32-bit, 64-bit and x86 Android devices.',
  },
  {
    question: 'What does 24/7 chat support mean?',
    answer:
      'It means our chat support team is available at any time to help. We speak English and local languages. Chat support is included with the Starter and Business plans.',
  },
  {
    question: 'What does priority support mean?',
    answer:
      'Priority support is the support tier included with Enterprise in place of 24/7 chat support. You can reach the team at ' +
      supportEmail +
      '.',
  },
  {
    question: 'Is my data secure?',
    answer:
      'Yes! We use bank-level security to protect your data. Your information is encrypted and backed up automatically.',
  },
];
