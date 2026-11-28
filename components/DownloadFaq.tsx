import { apkDetails, desktopDetails, desktopDownloadPath, downloadPath, faqs } from '@/data/site';
import { CopyButton } from './CopyButton';
import { ChevronIcon, DesktopIcon, DownloadIcon, PhoneIcon } from './Icons';
import { Reveal } from './Reveal';

export function DownloadFaq() {
  return (
    <section id="download" className="section" aria-labelledby="download-title">
      <div className="shell grid gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-10">
        <Reveal>
          <span className="eyebrow">Take it with you</span>
          <h2 id="download-title" className="section-title">
            Install Tundalo v1.4.
          </h2>
          <p className="section-lead">
            Download the signed Android APK for your phone or the portable Windows ZIP for your PC. Both run offline.
          </p>

          <div className="mt-6 grid gap-4">
            <div className="card overflow-hidden">
              <div className="relative bg-[var(--accent-soft)] px-6 py-7">
                <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl" aria-hidden="true" style={{ background: 'var(--theme-gradient)' }} />
                <div className="relative flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface)] text-[var(--accent)] shadow-soft">
                    <PhoneIcon className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">Signed APK</p>
                    <p className="mt-1 text-base font-bold tracking-tight">Tundalo v{apkDetails.version}</p>
                    <p className="text-xs text-[var(--muted)]">Android 7.0 (API 24) and newer</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <a href={downloadPath} download className="btn btn-primary w-full">
                  <DownloadIcon className="h-5 w-5" />
                  Download v{apkDetails.version} APK
                </a>

                <div className="mt-4 grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-4 text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-semibold text-[var(--muted)]">File size</span>
                    <span className="font-semibold text-[var(--ink)]">
                      {apkDetails.size} <span className="font-normal text-[var(--muted)]">({apkDetails.bytes})</span>
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-[var(--muted)]">SHA-256 checksum</span>
                      <CopyButton value={apkDetails.sha256} label="checksum" />
                    </div>
                    <p className="mt-1 break-all font-mono text-[0.68rem] leading-relaxed text-[var(--ink-soft)]">
                      {apkDetails.sha256}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">
                    What&apos;s new in v{apkDetails.version}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-soft)]">
                    {apkDetails.notes.map((note) => (
                      <li key={note} className="flex gap-2">
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          •
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ol className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  <li><strong className="text-[var(--ink)]">1.</strong> Open the downloaded APK on your Android phone.</li>
                  <li><strong className="text-[var(--ink)]">2.</strong> If Android asks, allow installation from unknown sources for this file.</li>
                  <li><strong className="text-[var(--ink)]">3.</strong> Open Tundalo and complete the short setup.</li>
                </ol>
                <p className="mt-5 rounded-xl bg-[var(--surface-2)] p-4 text-xs leading-relaxed text-[var(--muted)]">
                  Devices still on v1.2 should uninstall before installing v1.3 or newer. If you are already on v1.3, you
                  can update normally.
                </p>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="relative bg-[var(--accent-soft)] px-6 py-6">
                <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl" aria-hidden="true" style={{ background: 'var(--theme-gradient)' }} />
                <div className="relative flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface)] text-[var(--accent)] shadow-soft">
                    <DesktopIcon className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">Portable Windows</p>
                    <p className="mt-1 text-base font-bold tracking-tight">Tundalo v{desktopDetails.version}</p>
                    <p className="text-xs text-[var(--muted)]">{desktopDetails.requirements}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <a href={desktopDownloadPath} download className="btn btn-primary w-full">
                  <DownloadIcon className="h-5 w-5" />
                  Download v{desktopDetails.version} for Windows (ZIP)
                </a>

                <div className="mt-4 grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] p-4 text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="font-semibold text-[var(--muted)]">File size</span>
                    <span className="font-semibold text-[var(--ink)]">
                      {desktopDetails.size} <span className="font-normal text-[var(--muted)]">({desktopDetails.bytes})</span>
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold text-[var(--muted)]">SHA-256 checksum</span>
                      <CopyButton value={desktopDetails.sha256} label="checksum" />
                    </div>
                    <p className="mt-1 break-all font-mono text-[0.68rem] leading-relaxed text-[var(--ink-soft)]">
                      {desktopDetails.sha256}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--ink-soft)]">
                  {desktopDetails.notes.map((note) => (
                    <li key={note} className="flex gap-2">
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        •
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>

                <ol className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--ink-soft)]">
                  <li><strong className="text-[var(--ink)]">1.</strong> Extract the ZIP into any folder.</li>
                  <li><strong className="text-[var(--ink)]">2.</strong> Run <strong className="text-[var(--ink)]">Tundalo.exe</strong> from that folder.</li>
                  <li><strong className="text-[var(--ink)]">3.</strong> Complete the short setup and start recording sales.</li>
                </ol>
                <p className="mt-5 rounded-xl bg-[var(--surface-2)] p-4 text-xs leading-relaxed text-[var(--muted)]">
                  Records are stored locally in your Windows user AppData folder. This is the self-contained portable
                  build, so it needs no MSIX, Developer Mode or publisher certificate.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h3 className="text-xl font-bold tracking-tight">Frequently asked</h3>
          <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[0.98rem] font-bold marker:hidden">
                  {faq.question}
                  <ChevronIcon className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform duration-200 group-open:rotate-90" />
                </summary>
                <p className="faq-answer pb-5 pr-6 text-sm leading-relaxed text-[var(--ink-soft)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
