'use client';

import { appThemes, screenThumbUrl } from '@/data/site';
import { PixelPhone } from './PixelPhone';
import { Reveal } from './Reveal';

export function ThemeShowcase() {
  return (
    <section id="themes" className="section relative overflow-hidden" aria-labelledby="themes-title">
      <div className="shell relative grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_180px]">
        <Reveal>
          <span className="eyebrow">Make it yours</span>
          <h2 id="themes-title" className="section-title mt-3">
            Five themes inside the app.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Indigo, Ocean, Forest, Sunset and Midnight are selectable in Settings on both Android and Windows, and apply
            instantly. This website stays dark so the Tundalo logo stays crisp and readable.
          </p>

          <div className="mt-5 flex flex-wrap gap-2" aria-label="Themes available in the app">
            {appThemes.map((theme) => (
              <span
                key={theme.id}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-bold"
              >
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border border-[var(--line)]"
                  style={{ background: `linear-gradient(135deg, ${theme.brand.join(', ')})` }}
                />
                {theme.name}
              </span>
            ))}
          </div>

          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--ink-soft)]">
            <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: '#22D3EE' }} />
            Midnight — the dark theme, shown here.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto w-full max-w-[180px]">
            <PixelPhone
              src={screenThumbUrl('19-dashboard-midnight.png')}
              alt="Tundalo dashboard with the Midnight app theme applied."
              imageClassName="preview-fade"
            />
            <p className="mt-3 text-center text-[0.68rem] leading-snug text-[var(--muted)]">
              Android screenshot — the Windows app has the same themes.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
