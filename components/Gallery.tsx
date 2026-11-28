'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { galleryGroups, screenThumbUrl, screenUrl, screenshots, type GalleryGroup, type Screenshot } from '@/data/site';
import { ChevronIcon, CloseIcon } from './Icons';
import { Reveal } from './Reveal';

type Filter = 'All' | GalleryGroup;
type IndexedShot = { shot: Screenshot; index: number };

const filters: Filter[] = ['All', ...galleryGroups];

function ScreenshotCard({
  shot,
  index,
  interactive,
  onOpen,
}: {
  shot: Screenshot;
  index: number;
  interactive: boolean;
  onOpen: (index: number) => void;
}) {
  return (
    <button
      type="button"
      tabIndex={interactive ? 0 : -1}
      aria-hidden={interactive ? undefined : true}
      onClick={() => onOpen(index)}
      className="group card card-hover w-[9.5rem] shrink-0 p-2 text-left sm:w-[11rem] lg:w-[12.5rem]"
    >
      <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-[var(--surface-2)]">
        <img
          src={screenThumbUrl(shot.file)}
          alt={shot.alt}
          width={400}
          height={898}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </span>
      <span className="mt-2.5 block px-1 pb-1 text-xs font-bold leading-snug text-[var(--ink)]">{shot.caption}</span>
      <span className="block px-1 pb-1 text-[0.68rem] text-[var(--muted)]">{shot.group}</span>
    </button>
  );
}

function MarqueeRow({
  items,
  direction,
  onOpen,
}: {
  items: IndexedShot[];
  direction: 'ltr' | 'rtl';
  onOpen: (index: number) => void;
}) {
  if (items.length === 0) return null;

  const repeats = Math.max(1, Math.ceil(8 / items.length));
  const group = Array.from({ length: repeats }, (_, repeat) =>
    items.map((item) => ({ ...item, repeat })),
  ).flat();
  const duration = `${Math.max(24, group.length * 1.8)}s`;

  return (
    <div className="marquee-viewport">
      <div className={`marquee-track ${direction}`} style={{ animationDuration: duration }}>
        {[0, 1].map((groupIndex) => (
          <div key={groupIndex} className="marquee-group" aria-hidden={groupIndex === 1 ? true : undefined}>
            {group.map(({ shot, index, repeat }, cardIndex) => (
              <ScreenshotCard
                key={`${groupIndex}-${cardIndex}`}
                shot={shot}
                index={index}
                interactive={groupIndex === 0 && repeat === 0}
                onOpen={onOpen}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () => (filter === 'All' ? screenshots : screenshots.filter((shot) => shot.group === filter)),
    [filter],
  );

  const rows = useMemo(() => {
    const indexed = visible.map((shot, index) => ({ shot, index }));
    return [
      indexed.filter((_, index) => index % 2 === 0),
      indexed.filter((_, index) => index % 2 === 1),
    ];
  }, [visible]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setLightboxIndex((index) => (index === null ? 0 : (index + 1) % visible.length));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setLightboxIndex((index) => (index === null ? 0 : (index - 1 + visible.length) % visible.length));
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [lightboxIndex !== null, visible.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const selected = lightboxIndex === null ? null : visible[lightboxIndex];

  const changeFilter = (next: Filter) => {
    setFilter(next);
    setLightboxIndex(null);
  };

  return (
    <section id="screenshots" className="section" aria-labelledby="screenshots-title">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">The real app</span>
          <h2 id="screenshots-title" className="section-title">
            Look around Tundalo.
          </h2>
          <p className="section-lead">
            Screenshots from the Android app; the Windows desktop version uses the same screens and themes. Two rows
            drift in opposite directions — hover to pause, click to open, then use the arrow keys to browse.
          </p>
        </Reveal>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter screenshots">
          {filters.map((item) => (
            <button key={item} type="button" className="pill" aria-pressed={filter === item} onClick={() => changeFilter(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <MarqueeRow items={rows[0]} direction="ltr" onOpen={setLightboxIndex} />
        <MarqueeRow items={rows[1]} direction="rtl" onOpen={setLightboxIndex} />
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#00211f]/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="panel-in flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[var(--surface)] p-3 shadow-2xl sm:p-4"
          >
            <div className="flex items-center justify-between gap-3 px-1 pb-3">
              <div className="min-w-0">
                <h3 id="lightbox-title" className="truncate text-sm font-bold sm:text-base">
                  {selected.caption}
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  {selected.group} · {lightboxIndex! + 1} of {visible.length}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close screenshot viewer"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:text-[var(--accent)]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => setLightboxIndex((index) => (index === null ? 0 : (index - 1 + visible.length) % visible.length))}
                aria-label="Previous screenshot"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:text-[var(--accent)] sm:h-12 sm:w-12"
              >
                <ChevronIcon className="h-5 w-5 rotate-180" />
              </button>
              <img
                key={selected.file}
                src={screenUrl(selected.file)}
                alt={selected.alt}
                width={1080}
                height={2424}
                className="preview-fade max-h-[70vh] w-auto max-w-full rounded-xl border border-[var(--line)] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex((index) => (index === null ? 0 : (index + 1) % visible.length))}
                aria-label="Next screenshot"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface-2)] transition-colors hover:text-[var(--accent)] sm:h-12 sm:w-12"
              >
                <ChevronIcon className="h-5 w-5" />
              </button>
            </div>
            <p className="px-2 pb-1 pt-3 text-center text-xs text-[var(--muted)]">Arrow keys to navigate · Esc to close</p>
          </div>
        </div>
      )}
    </section>
  );
}
