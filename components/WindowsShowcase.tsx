import { desktopDetails, desktopDownloadPath, desktopScreens } from '@/data/site';
import { DesktopShowcase } from './DesktopShowcase';
import { DownloadIcon } from './Icons';
import { Reveal } from './Reveal';

const highlights = [
  'Dashboard, sales, customers and products',
  'PDF receipts by email or WhatsApp Web',
  'Five themes and the same UGX plans',
  'Records stay local — no account or internet',
];

export function WindowsShowcase() {
  return (
    <section id="windows" className="section relative overflow-hidden" aria-labelledby="windows-title">
      <div className="shell relative grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal>
          <span className="eyebrow">Tundalo on desktop</span>
          <h2 id="windows-title" className="section-title mt-3">
            The same shop, on a bigger screen.
          </h2>
          <p className="section-lead mt-3">
            Tundalo for Windows has the same tools as the Android app, built for the counter or back office. Tap the
            laptop to browse {desktopScreens.length} real desktop screens — just like the Pixel shows the phone app.
          </p>
          <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-[var(--ink-soft)]">
            {highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-[var(--accent)]">
                  •
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href={desktopDownloadPath} download className="btn btn-primary mt-6">
            <DownloadIcon className="h-5 w-5" />
            Download for Windows (ZIP)
          </a>
          <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">
            Portable v{desktopDetails.version} · {desktopDetails.size} ({desktopDetails.bytes}) ·{' '}
            {desktopDetails.requirements}. No installer, Developer Mode or certificate.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto w-full max-w-[760px]">
            <DesktopShowcase />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
