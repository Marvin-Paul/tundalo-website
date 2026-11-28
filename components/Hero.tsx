import { ArrowRightIcon, DownloadIcon } from './Icons';
import { Counter } from './Counter';
import { HeroPhone } from './HeroPhone';
import { downloadPath } from '@/data/site';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-12">
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell relative grid items-center gap-8 sm:gap-12 md:grid-cols-[minmax(0,1fr)_minmax(300px,330px)] md:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] lg:gap-10">
        <div className="max-w-2xl">
          <span className="eyebrow hero-rise">Offline-first sales &amp; receipts · Uganda</span>
          <h1 className="hero-rise mt-5 text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-[1.2] tracking-[-0.025em]" style={{ animationDelay: '80ms' }}>
            Run your shop with <span className="gradient-text">confidence.</span>
            <span className="mt-1.5 block text-[0.76em] font-medium leading-[1.35] tracking-normal text-[var(--ink-soft)]">
              Sales, records and receipts in one beautiful offline app for Android and Windows.
            </span>
          </h1>
          <p className="hero-rise mt-5 max-w-xl text-[0.95rem] leading-relaxed text-[var(--ink-soft)]" style={{ animationDelay: '160ms' }}>
            Tundalo keeps your customers, products and sales records on your device — your Android phone or your Windows
            PC. Create records without internet, see what is outstanding, send a PDF receipt by email or WhatsApp, and
            choose from five polished themes. Plans are shown in UGX.
          </p>

          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <a className="btn btn-primary w-full sm:w-auto" href={downloadPath} download>
              <DownloadIcon className="h-5 w-5" />
              Download for Android
            </a>
            <a className="btn btn-secondary w-full sm:w-auto" href="#screenshots">
              See the screenshots
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
          <p className="hero-rise mt-3 text-xs text-[var(--muted)]" style={{ animationDelay: '280ms' }}>
            Need the desktop version? <a href="#download" className="font-semibold text-[var(--accent)] no-underline hover:underline">Get Tundalo for Windows</a>.
          </p>

          <dl className="hero-rise mt-8 flex flex-wrap gap-x-9 gap-y-4 border-t border-[var(--line)] pt-5" style={{ animationDelay: '320ms' }}>
            {[
              { value: 5, label: 'themes' },
              { value: 3, label: 'plans' },
              { value: 33, label: 'real screenshots' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-xl font-bold tracking-tight">
                  <Counter value={stat.value} />
                  <span className="ml-2 text-xs font-medium text-[var(--muted)]">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-rise" style={{ animationDelay: '400ms' }}>
          <HeroPhone className="relative mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[360px]" />
        </div>
      </div>
    </section>
  );
}
