import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Gallery } from '@/components/Gallery';
import { WindowsShowcase } from '@/components/WindowsShowcase';
import { ThemeShowcase } from '@/components/ThemeShowcase';
import { Pricing } from '@/components/Pricing';
import { DownloadFaq } from '@/components/DownloadFaq';
import { plans } from '@/data/site';

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'Tundalo',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Android 7.0 and newer; Windows 10 (19041+) or Windows 11 (x64)',
            softwareVersion: '1.4',
            description:
              'Offline-first sales and receipts app for small businesses in Uganda, available on Android phones and Windows PCs. Add customers, products and sales, track stock, and send PDF receipts by email or WhatsApp.',
            featureList: [
              'Available for Android and Windows',
              'Offline-first record keeping',
              'Customers, products and sales',
              'PDF receipts by email or WhatsApp',
              'Five selectable themes',
              'UGX monthly plans',
            ],
            offers: plans.map((plan) => ({
              '@type': 'Offer',
              name: plan.name,
              price: plan.numericPrice,
              priceCurrency: 'UGX',
            })),
          }),
        }}
      />
      <Hero />
      <Features />
      <Gallery />
      <WindowsShowcase />
      <ThemeShowcase />
      <Pricing />
      <DownloadFaq />
    </>
  );
}
