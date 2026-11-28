import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { plans, supportEmail } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The terms for using the Tundalo Android app and this website.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="27 November 2026"
      intro="These terms cover the Tundalo Android app and this website. By installing the app or using the site, you agree to them."
      sections={[
        {
          heading: 'Using the app',
          paragraphs: [
            'Tundalo is licensed for use on the Android phone or Windows PC you control. You may use it to record and manage your own business information and to prepare receipts for your customers.',
            'Keep your device secure and make sure the contact details you enter are accurate, especially the business email used on receipts.',
          ],
        },
        {
          heading: 'Plans and limits',
          paragraphs: [
            'The app lists three monthly rates. Plan limits apply to new records created on the device.',
            'Payment and activation details are provided separately. This website does not take payment.',
          ],
          bullets: plans.map(
            (plan) => `${plan.name} — ${plan.price}/month: ${plan.limits.join(', ')}.`,
          ),
        },
        {
          heading: 'Support',
          paragraphs: [
            'Starter and Business include 24/7 chat support. Our support team speaks English and local languages. Enterprise includes priority support.',
            `You can contact the team at ${supportEmail}.`,
          ],
        },
        {
          heading: 'Installation and updates',
          paragraphs: [
            'The Android download on this site is a signed APK for Android 7.0 (API 24) and newer. Android may ask you to allow installation from unknown sources for this file. Devices still on v1.2 should uninstall before installing v1.3 or newer; if you are already on v1.3, you can update normally.',
            'The Windows download is a self-contained portable ZIP for 64-bit Windows 10 version 19041 or newer, or Windows 11. Extract it and run Tundalo.exe from the folder. It needs no installer, Developer Mode or publisher certificate.',
          ],
        },
        {
          heading: 'Availability and responsibility',
          paragraphs: [
            'Tundalo works offline, but no software can be guaranteed free of errors. Keep your own copies of important records.',
            'You are responsible for the accuracy of the information you enter and for complying with any rules that apply to your business and your customers.',
          ],
        },
        {
          heading: 'Changes and contact',
          paragraphs: [
            'These terms may change as the app develops. The current version will always be published on this page.',
            `For questions, email ${supportEmail}. See also our privacy policy.`,
          ],
        },
      ]}
    />
  );
}
