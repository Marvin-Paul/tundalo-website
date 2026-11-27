'use client';

import { themes, type ThemeId } from '@/data/site';
import { CheckIcon } from './Icons';
import { Reveal } from './Reveal';
import { useTheme } from './ThemeProvider';

const previewAlts: Record<ThemeId, string> = {
  indigo: 'Tundalo dashboard with the Indigo theme and sample data.',
  ocean: 'Settings screen showing the Ocean theme.',
  forest: 'Settings screen showing the Forest theme.',
  sunset: 'Settings screen showing the Sunset theme.',
  midnight: 'Tundalo dashboard with the Midnight theme applied.',
};

export function ThemeShowcase() {
  const { theme, setTheme } = useTheme();
  const active = themes.find((option) => option.id === theme) ?? themes[0];

  return (
    <section id="themes" className="section relative overflow-hidden" aria-labelledby="themes-title">
      <div className="shell relative grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_180px]">
        <Reveal>
          <span className="eyebrow">Make it yours</span>
          <h2 id="themes-title" className="section-title mt-3">
            Five moods. Same dependable app.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Pick a theme in Settings and it applies instantly — no restart, no rebuild. Your choice is restored the next
            time you open Tundalo.
          </p>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose a theme">
            {themes.map((option) => {
              const isActive = option.id === theme;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setTheme(option.id)}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    borderColor: isActive ? option.brand[0] : 'var(--line)',
                    background: isActive ? 'var(--accent-soft)' : 'var(--surface)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full border border-[var(--line)]"
                    style={{ background: `linear-gradient(135deg, ${option.brand.join(', ')})` }}
                  />
                  {option.name}
                  {isActive && <CheckIcon className="check-pop h-3.5 w-3.5 text-[var(--accent)]" />}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--ink-soft)]">
            <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ background: active.brand[0] }} />
            {active.name} — {active.description}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto w-full max-w-[180px]">
            <div className="phone-frame">
              <img
                key={active.id}
                src={active.preview}
                alt={previewAlts[active.id]}
                width={1080}
                height={2424}
                loading="lazy"
                className="phone-screen preview-fade"
              />
            </div>
            <p className="mt-3 text-center text-[0.68rem] leading-snug text-[var(--muted)]">
              This site remembers your choice in this browser.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
