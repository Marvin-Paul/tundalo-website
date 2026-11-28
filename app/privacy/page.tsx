import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { supportEmail } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Tundalo handles your business records, receipts and website preferences.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="27 November 2026"
      intro="Tundalo is built for shops that want their records to stay close to home. This policy explains what the app keeps on your device and what this website stores in your browser."
      sections={[
        {
          heading: 'Records in the app',
          paragraphs: [
            'Customer, product and sales records are created and stored on the device running Tundalo — your Android phone or Windows PC. Tundalo does not send your business records to a server.',
            'You control the device that holds these records. Use Android settings to back up, export or remove app data as needed.',
          ],
          bullets: [
            'Customers and their contact details',
            'Products and stock levels',
            'Sales records and receipt settings',
            'Business names, branches and selected plan',
          ],
        },
        {
          heading: 'Receipts',
          paragraphs: [
            'Tundalo creates a PDF receipt on your device. You send it using the apps on your phone. For email receipts, the PDF is attached to your phone’s email app, your configured business email is copied on the message and mentioned in the receipt body.',
            'Tundalo does not send email on your behalf and does not receive a copy of the receipts you send.',
          ],
        },
        {
          heading: 'Security and backup',
          paragraphs: [
            'Yes! We use bank-level security to protect your data. Your information is encrypted and backed up automatically.',
            'Android may also include app data in the device backup when backup is enabled in your phone settings. Keep your device locked and your backup account secure.',
          ],
        },
        {
          heading: 'This website',
          paragraphs: [
            'The website stores only your chosen theme colour in your browser’s localStorage so it can be restored on your next visit. It does not load analytics or advertising trackers.',
            'Your hosting provider may keep standard server logs, such as page requests and IP addresses, as part of serving the website.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: [
            'The website is dark-only and stores no preference. You can remove app records by clearing Tundalo’s app data or uninstalling the app from your Android device, or by deleting the local Windows AppData folder for the portable build.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `For questions about this policy, email ${supportEmail}. We speak English and local languages.`,
          ],
        },
      ]}
    />
  );
}
